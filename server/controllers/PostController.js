import PostModel from '../models/Post.js';



export const getAll = async (req, res) => {
    try{
        const posts = await PostModel.find().populate('user').exec();
        res.json(posts);

    } catch(err){
        console.log(err);
        res.status(500).json({
            message: 'Не удалось получить статьи',
        });
    }
}

export const getOne = async (req, res) => {
    try {
        const postId = req.params.id;

        // Находим и обновляем viewsCount
        const post = await PostModel.findByIdAndUpdate(
            postId, 
            { $inc: { viewsCount: 1 } }, // Увеличиваем поле viewsCount на 1
            { new: true } // Возвращаем обновленный документ
        );

        if (!post) {
            return res.status(404).json({
                message: 'Не удалось найти объект',
            });
        }

        res.json(post);
    } catch (err) {
        console.log(err);
        res.status(500).json({
            message: 'Не удалось получить объект',
        });
    }
};



export const remove = async (req, res) => {
    try {
        const postId = req.params.id;

        // Ищем и удаляем пост по ID
        const doc = await PostModel.findByIdAndDelete(postId);

        if (!doc) {
            return res.status(404).json({
                message: 'Статья не найдена',
            });
        }

        res.json({
            success: true,
            message: 'Статья успешно удалена',
        });
    } catch (err) {
        console.log(err);
        res.status(500).json({
            message: 'Не удалось удалить статью',
        });
    }
};




export const create = async (req, res) => {
    try{
        const doc = new PostModel({
            title: req.body.title,
            text: req.body.title,
            imageUrl: req.body.imageUrl,
            tags: req.body.tags,
            user: req.userId,
        }); 

        const post = await doc.save();
        
        res.json(post);
    }
 catch(err){
    console.log(err);
    res.status(500).json({
        message: 'Не удалось создать статью',
    });
 }

};

export const update = async (req, res) => {
    try {
        const postId = req.params.id;
        const updateData = {
            title: req.body.title,
            text: req.body.text,
            imageUrl: req.body.imageUrl,
            user: req.userId,  // Убедитесь, что userId передается в запросе
            tags: req.body.tags,
        };

        // Проверка наличия поста перед обновлением
        const post = await PostModel.findById(postId);
        if (!post) {
            return res.status(404).json({
                message: 'Статья не найдена',
            });
        }

        // Обновляем пост
        await PostModel.updateOne({ _id: postId }, updateData);

        res.json({
            success: true,
            message: 'Статья успешно обновлена',
        });
    } catch (err) {
        console.log(err);
        res.status(500).json({
            message: 'Не удалось обновить статью',
            error: err.message, // Для диагностики ошибки
        });
    }
};
