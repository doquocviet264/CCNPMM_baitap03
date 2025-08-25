import { Request, Response } from "express";
import db from "../models/index";
import * as CRUDService from '../services/CRUDService';


// Hàm getHomePage
const getHomePage = async (req: Request, res: Response): Promise<void> => {
  try {
    const data = await db.User.findAll();
    console.log("......");
    console.log(data);
    console.log("......");
    res.render("homepage.ejs", {
      data: JSON.stringify(data),
    });
  } catch (e) {
    console.log(e);
  }
};

// Hàm getAboutPage
const getAboutPage = (req: Request, res: Response): void => {
  res.render("test/about.ejs");
};

// Hàm getCRUD
const getCRUD = (req: Request, res: Response): void => {
  res.render("crud.ejs");
};

// Hàm getFindAllCrud
const getFindAllCrud = async (req: Request, res: Response): Promise<void> => {
  const data = await CRUDService.getAllUser();
  console.log("......");
  console.log(data);
  console.log("......");
  res.render("users/findAllUser.ejs", {
    datalist: data,
  });
};

// Hàm postCRUD
const postCRUD = async (req: Request, res: Response): Promise<void> => {
  const message = await CRUDService.createNewUser(req.body);
  console.log(req.body);
  console.log(message);
  res.send("Post crud to server");
};

// Hàm getEditCRUD
const getEditCRUD = async (req: Request, res: Response): Promise<void> => {
  const userId = req.query.id as string | undefined;
  if (userId) {
    const userData = await CRUDService.getUserInfoById(+userId);
    console.log("---");
    console.log(userData);
    console.log("---");
    res.render("users/editUser.ejs", {
      data: userData,
    });
  } else {
    res.send("Không lấy được id");
  }
};

// Hàm putCRUD
const putCRUD = async (req: Request, res: Response): Promise<void> => {
  const data = req.body;
  const allUsers = await CRUDService.updateUser(data);
  res.render("users/findAllUser.ejs", {
    dataList: allUsers,
  });
};

// Hàm deleteCRUD
const deleteCRUD = async (req: Request, res: Response): Promise<void> => {
  const id = req.query.id as string | undefined;
  if (id) {
    await CRUDService.deleteUserById(+id);
    res.send("Deleted!!!!!!!!!!!!!");
  } else {
    res.send("Not find user");
  }
};

export {
  getHomePage,
  getAboutPage,
  getCRUD,
  postCRUD,
  getFindAllCrud,
  getEditCRUD,
  putCRUD,
  deleteCRUD,
};
