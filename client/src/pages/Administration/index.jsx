// Импортируем необходимые модули из React и Redux
import React, { useEffect } from 'react'; // useEffect для работы с побочными эффектами
import { useDispatch, useSelector } from 'react-redux'; // useDispatch для отправки действий, useSelector для получения данных из Redux
import { fetchDetails, fetchRemoveDetail } from '../../redux/slices/details'; // Импортируем асинхронные действия для получения и удаления деталей

import './administration.css'; // Импортируем стили для компонента
import { Link } from 'react-router-dom'; // Импортируем Link для навигации между страницами

// Основной компонент Administration
export const Administration = () => {
  const dispatch = useDispatch(); // Получаем функцию dispatch для отправки действий
  const { details } = useSelector((state) => state.details); // Получаем состояние деталей из Redux

  const isDetailsLoading = details.status === 'loading'; // Проверяем, в состоянии ли загрузки детали

  // useEffect хук для загрузки данных при монтировании компонента
  useEffect(() => {
    dispatch(fetchDetails()); // Отправляем действие для получения списка деталей
  }, [dispatch]); // Эффект сработает при изменении dispatch

  // Функция для удаления детали
  const onClickRemove = (id) => {
    if (window.confirm('Вы действительно хотите удалить объект?')) { // Ожидаем подтверждения от пользователя
      dispatch(fetchRemoveDetail(id)) // Отправляем действие для удаления детали
        .then(() => {
          // После удаления локально удаляем деталь из списка
          dispatch(removeDetailFromList(id)); // Удаляем деталь из локального списка (функция removeDetailFromList не определена в коде, возможно это ошибка)
        })
        .catch((error) => {
          console.error('Ошибка удаления:', error); // Логируем ошибку, если удаление не удалось
        });
    }
  };

  return (
    <div className="content-admin">
      {/* Блок управления для добавления новой детали */}
      <div className="controls">
        <Link to="/add-detail"> {/* Ссылка на страницу добавления детали */}
          <button className="add-detail-button">Добавить деталь</button> {/* Кнопка для добавления новой детали */}
        </Link>
      </div>

      {/* Список деталей */}
      <div className="details-list-admin">
        {(isDetailsLoading ? [] : details.items).map((obj) => ( // Если данные загружаются, отображаем пустой список, иначе - детали
          <div key={obj._id} className="detail-row"> {/* Для каждой детали создаём строку */}
            {/* Блок с изображением детали */}
            <div className="detail-image-container">
              <img
                src={obj.imageUrl || '/default-detail-image.jpg'} // Если у детали нет изображения, показываем заглушку
                alt={obj.name} // Альтернативный текст для изображения
                className="detail-image" // Класс для стилизации изображения
              />
            </div>

            {/* Информация о детали */}
            <div className="detail-info">
              <span className="detail-name">{obj.name}</span> {/* Название детали */}
              <span className="detail-price">{obj.price}$</span> {/* Цена детали */}
            </div>

            {/* Блок с действиями */}
            <div className="detail-actions">
              <button onClick={() => onClickRemove(obj._id)} className="delete-button">
                Удалить {/* Кнопка для удаления детали */}
              </button>
              <Link to={`/details/${obj._id}/edit`}> {/* Ссылка на страницу редактирования детали */}
                <button className="edit-button">Изменить</button> {/* Кнопка для редактирования детали */}
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
