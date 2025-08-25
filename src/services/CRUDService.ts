import bcrypt from "bcryptjs";
import db from "../models/index";
import { User } from "../models/user"; // giả sử bạn có export User model kiểu này

const saltRounds = 10;

interface IUser {
  id?: number;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  address: string;
  phoneNumber: string;
  gender: string | boolean; // nhận '1' hoặc boolean
  roleId: string;
  positionId?: string;
  image?: string | null;
}

const createNewUser = async (data: IUser): Promise<string> => {
  try {
    const hashPasswordFromBcrypt = await hashUserPassword(data.password);
    await db.User.create({
      email: data.email,
      password: hashPasswordFromBcrypt,
      firstName: data.firstName,
      lastName: data.lastName,
      address: data.address,
      phoneNumber: data.phoneNumber,
      gender: data.gender === "1" ? true : false,
      roleId: data.roleId,
      positionId: data.positionId,
      image: data.image ?? null,
    });
    return "OK create a new user successful!";
  } catch (e) {
    throw e;
  }
};

const hashUserPassword = (password: string): Promise<string> => {
  return bcrypt.hash(password, saltRounds);
};

const getAllUser = async (): Promise<User[]> => {
  try {
    const users = await db.User.findAll({
      raw: true,
    });
    return users;
  } catch (e) {
    throw e;
  }
};

const getUserInfoById = async (userId: number): Promise<User | {}> => {
  try {
    const user = await db.User.findOne({
      where: { id: userId },
      raw: true,
    });
    if (user) {
      return user;
    } else {
      return {};
    }
  } catch (e) {
    throw e;
  }
};

const updateUser = async (data: IUser & { id: number }): Promise<User[] | void> => {
  try {
    const user = await db.User.findOne({
      where: { id: data.id },
    });
    if (user) {
      user.firstName = data.firstName;
      user.lastName = data.lastName;
      user.address = data.address;
      await user.save();

      const allUsers = await db.User.findAll();
      return allUsers;
    } else {
      return;
    }
  } catch (e) {
    throw e;
  }
};

const deleteUserById = async (userId: number): Promise<string> => {
  try {
    const user = await db.User.findOne({
      where: { id: userId },
    });
    if (user) {
      await user.destroy();
      return "User deleted successfully";
    } else {
      return "User not found";
    }
  } catch (e) {
    throw e;
  }
};

export {
  createNewUser,
  getAllUser,
  getUserInfoById,
  updateUser,
  deleteUserById,
};
