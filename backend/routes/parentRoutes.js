const express = require('express');
const router = express.Router();

const db = require('../config/db');

router.get('/parent-test', (req, res) => {
    res.send('Parent Routes Working');
});

router.get('/parents', (req, res) => {

    const sql = "SELECT * FROM parents";

    db.query(sql, (err, result) => {

        if (err) {
            console.log(err);
            return res.status(500).send("Database Error");
        }

        res.json(result);

    });

});

router.post('/parent', (req, res) => {

    const { parent_name, mobile } = req.body;

    const sql = `
        INSERT INTO parents
        (parent_name, mobile)
        VALUES (?, ?)
    `;

    db.query(sql, [parent_name, mobile], (err, result) => {

        if (err) {
            console.log(err);
            return res.status(500).send("Database Error");
        }

        res.json({
            success: true,
            message: 'Parent Added'
        });

    });

});

router.get('/report', (req, res) => {

    const sql = `
        SELECT
            s.student_name,
            p.parent_name,
            f.total_fee,
            f.paid_fee,
            (f.total_fee - f.paid_fee) AS pending_fee

        FROM students s

        JOIN parents p
        ON s.parent_id = p.id

        JOIN fees f
        ON s.id = f.student_id
    `;

    db.query(sql, (err, result) => {

        if (err) {
            console.log(err);
            return res.status(500).send("Database Error");
        }

        res.json(result);

    });

});

console.log('Parent Routes Loaded');

router.get('/dashboard', (req, res) => {

    const sql = `
        SELECT
            (SELECT COUNT(*) FROM students) AS total_students,
            (SELECT COUNT(*) FROM parents) AS total_parents,
            (SELECT IFNULL(SUM(paid_fee),0) FROM fees) AS collected_fees,
            (SELECT IFNULL(SUM(total_fee - paid_fee),0) FROM fees) AS pending_fees
    `;

    db.query(sql, (err, result) => {

        if(err){
            console.log(err);
            return res.status(500).send("Database Error");
        }

        res.json(result[0]);

    });

});

module.exports = router;