const User = require("../models/user");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

exports.register = async (req, res) => {
	try {

		const {
			name,
			email,
			password
		} = req.body;

		const existingUser = await User.findOne({
			where: {
				email
			}
		});

		if (existingUser) {
			return res.status(400).json({
				success: false,
				message: "Email already exists"
			});
		}

		const hashedPassword =
			await bcrypt.hash(password, 10);

		const user = await User.create({
			name,
			email,
			password: hashedPassword
		});

		res.status(201).json({
			success: true,
			message: "User registered successfully"
		});

	} catch (error) {

		res.status(500).json({
			success: false,
			message: error.message
		});

	}
};

exports.login = async (req, res) => {

	try {

		const {
			email,
			password
		} = req.body;

		const user = await User.findOne({
			where: {
				email
			}
		});

		if (!user) {
			return res.status(400).json({
				success: false,
				message: "Invalid credentials"
			});
		}

		const isMatch =
			await bcrypt.compare(
				password,
				user.password
			);

		if (!isMatch) {
			return res.status(400).json({
				success: false,
				message: "Invalid credentials"
			});
		}

		const token = jwt.sign({
				id: user.id,
				role: user.role
			},
			process.env.JWT_SECRET, {
				expiresIn: "1d"
			}
		);

		res.status(200).json({
			success: true,
			message: "Login successful",
			token,
			role: user.role,
			userId: user.id,
			name: user.name
		});

	} catch (error) {

		res.status(500).json({
			success: false,
			message: error.message
		});

	}

};