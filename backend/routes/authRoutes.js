const express = require('express');
const router = express.Router();

const db = require('../config/db');

router.post('/send-otp', (req, res) => {

    const mobile = req.body.mobile;

    const otp = Math.floor(
        100000 + Math.random() * 900000
    );

    const sql = `
        INSERT INTO otp_codes
        (mobile, otp, expiry_time)
        VALUES
        (?, ?, DATE_ADD(NOW(), INTERVAL 5 MINUTE))
    `;

    db.query(
        sql,
        [mobile, otp],
        (err, result) => {

            if(err){
                console.log(err);
                return res.status(500).send("Database Error");
            }

            res.json({
                success:true,
                otp:otp
            });

        }
    );

});

router.post('/verify-otp', (req, res) => {

    const { mobile, otp } = req.body;

    const sql = `
        SELECT *
        FROM otp_codes
        WHERE mobile = ?
        AND otp = ?
        ORDER BY id DESC
        LIMIT 1
    `;

    db.query(sql, [mobile, otp], (err, result) => {

        if(err){
            console.log(err);
            return res.status(500).send("Database Error");
        }

        if(result.length === 0){
            return res.json({
                success:false,
                message:"Invalid OTP"
            });
        }

        res.json({
            success:true,
            message:"Login Successful"
        });

    });

});

router.post('/admin-login', (req, res) => {

    const { username, password } = req.body;

    const sql = `
        SELECT *
        FROM admins
        WHERE username = ?
        AND password = ?
    `;

    db.query(
        sql,
        [username, password],
        (err, result) => {

            if (err) {
                console.log(err);
                return res.status(500).send("Database Error");
            }

            if (result.length === 0) {
                return res.json({
                    success: false,
                    message: "Invalid Credentials"
                });
            }

            res.json({
                success: true,
                message: "Login Successful"
            });

        }
    );

});

module.exports = router;