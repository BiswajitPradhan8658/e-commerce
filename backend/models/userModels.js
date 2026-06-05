import { DataTypes } from 'sequelize';
import { sequelize } from '../database/db.js'; 

const User = sequelize.define('User', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    firstname: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: { notEmpty: true }
    },
    lastname: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: { notEmpty: true }
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: { isEmail: true }
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false
    },
    phoneno: {
    type: DataTypes.STRING,
    allowNull: true, // Optional during initial signup
    validate: {
        // Allows digits, spaces, +, -, (, )
        is: /^[0-9\s+()\-]*$/i
    }
},
    profilepic: {
        type: DataTypes.STRING,
        allowNull: true,
        defaultValue: null
    },
    profilepicpublicid: {
        type: DataTypes.STRING,
        allowNull: true,
        defaultValue: null
    },
    role: {
        type: DataTypes.ENUM('user', 'admin', 'seller'),
        allowNull: false,
        defaultValue: 'user'
    },
    address: {
        type: DataTypes.TEXT, // Using TEXT since addresses can be long
        allowNull: true,
        defaultValue: null
    },
    city: {
        type: DataTypes.STRING,
        allowNull: true,
        defaultValue: null
    },
    zipcode: {
        type: DataTypes.STRING(10), // STRING instead of INTEGER because postal codes can start with 0 or contain hyphens/letters (e.g., US/UK zip codes)
        allowNull: true,
        defaultValue: null
    },
    token: {
        type: DataTypes.TEXT, 
        allowNull: true,
        defaultValue: null
    },
    isverified: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false
    },
    isloggedin: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false
    },
    otp: {
        type: DataTypes.STRING(6),
        allowNull: true,
        defaultValue: null
    },
    otpexpary: {
        type: DataTypes.DATE, // Stores timestamps (YYYY-MM-DD HH:MM:SS) to easily check if the OTP has expired
        allowNull: true,
        defaultValue: null
    }
}, {
    timestamps: true, 
    tableName: 'users' 
});

export default User;