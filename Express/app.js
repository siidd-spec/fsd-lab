import express from "express";
import fs from "fs";

const app = express();

app.use(express.json());

const bookData = JSON.parse(fs.readFileSync("./data/books.json"));

app.get("/api/v1/books", (req, res) => {
  try {
    res.status(200).json({
      status: "success",
      data: {
        books: bookData,
      },
    });
  } catch (error) {
    res.status(500).json({
      status: "Fail",
      message: "Internal Server Error",
      reason: error.message,
    });
  }
});

app.get("/api/v1/books/:id", (req, res) => {
  try {
    const book = bookData.find((book) => book.id === Number(req.params.id));
    if (!book) {
      return res.status(404).json({
        status: "fail",
        message: "No Book found for this " + req.params.id + ".",
      });
    }
    res.status(200).json({
      status: "success",
      data: {
        book,
      },
    });
  } catch (error) {
    //json json data
    res.status(500).json({
      status: "Fail",
      message: "Internal Server Error",
      reason: error.message,
    });
  }
});

app.post("api/v1/books", async (req, res) => {
  // console.log(req.body)
  // res.send("POST Req")

  bookData.push(req.body);

  const result = await fs.writeFile(
    "./data/books.json",
    JSON.stringify(bookData),
  );
  try {
    res.status(201).json({
      status: "Success",
      data: {
        book: req.body,
      },
    });
  } catch (error) {
    res.status(500).json({
      status: "Fail",
      message: "Internal Server Error",
      reason: error.message,
    });
  }
});

app.patch("/api/v1/books/:id", async (req, res) => {
  try {
    let { id } = req.params.id; //Object destructing
    let bookToUpdate = bookData.find((book) => book.id === id);
    const bookIndex = bookData.indexOf(bookToupdate);
    let updatedBook = Object.assign(bookToUpdate, req.body);
    bookData[bookIndex] = updatedBook;
    await fs.readFile("./data/books.json", JSON.stringify(bookData));
    res.status(200).json({
      status: "Success",
      data: {
        book: updatedBook,
      },
    });
  } catch {
    res.status(500).json({
      status: "Fail",
    });
  }
});

app.listen(8030, () => {
  console.log("Server is running...");
});
