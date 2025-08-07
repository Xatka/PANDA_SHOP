import ReviewModel from '../models/Review.js';

export const create = async (req, res) => {
    try {
        const doc = new ReviewModel({
            text: req.body.text,
            grade: req.body.grade,
            user: req.userId,
        });

        const review = await doc.save();

        res.json(review);
    } catch (err) {
        console.log(err);
        res.status(500).json({
            message: 'Не удалось создать объект',
        })
    }
};

export const getAll = async (req, res) => {
    try {
        const reviews = await ReviewModel.find().populate('user');

        res.json(reviews);
    } catch (err) {
        console.log(err);
        res.status(500).json({
            message: 'Не удалось получить объекты',
        })
    }
};
