import DetailModel from '../models/Detail.js';

export const create = async (req, res) => {
    const { name, description, price, imageUrl } = req.body;

    try {
        const newDetail = new DetailModel({ name, description, price, imageUrl });
        const savedDetail = await newDetail.save();
        res.json(savedDetail);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Не удалось создать объект' });
    }
};

export const getAll = async (req, res) => {
    try {
        const details = await DetailModel.find();
        res.json(details);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Не удалось получить объекты' });
    }
};

export const getOne = async (req, res) => {
    const detailId = req.params.id;

    try {
        const detail = await DetailModel.findById(detailId);
        if (!detail) {
            return res.status(404).json({ message: 'Не удалось найти объект' });
        }
        res.json(detail);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Не удалось получить объект' });
    }
};

export const remove = async (req, res) => {
    const detailId = req.params.id;

    try {
        const deletedDetail = await DetailModel.findOneAndDelete({ _id: detailId });
        if (!deletedDetail) {
            return res.status(404).json({ message: 'Не удалось найти объект' });
        }
        res.json({ success: true });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Не удалось удалить объект' });
    }
};

export const update = async (req, res) => {
    const detailId = req.params.id;
    const { name, description, price, imageUrl } = req.body;

    try {
        const updateResult = await DetailModel.updateOne(
            { _id: detailId },
            { name, description, price, imageUrl }
        );

        if (updateResult.nModified === 0) {
            return res.status(404).json({ message: 'Не удалось обновить объект' });
        }

        res.json({ success: true });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Не удалось обновить объект' });
    }
};