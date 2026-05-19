const Complaint = require("../models/Complaint");

exports.addComplaint = async (req, res) => {

    try {

        const complaint = await Complaint.create(req.body);

        res.status(201).json({
            message: "Complaint Added Successfully",
            complaint
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });
    }
};

exports.getComplaints = async (req, res) => {

    try {

        const complaints = await Complaint.find();

        res.status(200).json(complaints);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });
    }
};

exports.searchComplaint = async (req, res) => {

    try {

        const search =
        req.query.search;

        const complaints =
        await Complaint.find({

            $or: [

                {
                    location: {
                        $regex: search,
                        $options: "i"
                    }
                },

                {
                    category: {
                        $regex: search,
                        $options: "i"
                    }
                },

                {
                    title: {
                        $regex: search,
                        $options: "i"
                    }
                }

            ]
        });

        res.status(200).json(
            complaints
        );

    } catch (error) {

        res.status(500).json({

            message:
            error.message

        });
    }
};
exports.updateComplaint = async (req, res) => {

    try {

        const complaint =
        await Complaint.findByIdAndUpdate(

            req.params.id,

            req.body,

            { new: true }
        );

        res.status(200).json(complaint);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });
    }
};

exports.deleteComplaint = async (req, res) => {

    try {

        await Complaint.findByIdAndDelete(
            req.params.id
        );

        res.status(200).json({
            message: "Complaint Deleted"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });
    }
};