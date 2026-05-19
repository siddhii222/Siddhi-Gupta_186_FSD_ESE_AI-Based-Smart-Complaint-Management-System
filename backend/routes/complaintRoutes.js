const express = require("express");

const router = express.Router();

const verifyToken =
require("../middleware/authMiddleware");

const {

    addComplaint,
    getComplaints,
    searchComplaint,
    updateComplaint,
    deleteComplaint

} = require("../controllers/complaintController");

router.post(
    "/",
    verifyToken,
    addComplaint
);

router.get(
    "/",
    verifyToken,
    getComplaints
);

router.get(
    "/search",
    verifyToken,
    searchComplaint
);

router.put(
    "/:id",
    verifyToken,
    updateComplaint
);

router.delete(
    "/:id",
    verifyToken,
    deleteComplaint
);

module.exports = router;