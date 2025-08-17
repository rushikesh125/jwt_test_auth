import express from "express";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();
const app = express();

const PORT = process.env.PORT || 5000;
const jwt_key = process.env.JWT_KEY
app.use(express.json());

app.get("/", (req, res) => {
  return res.json({ msg: "Hello World" });
});
app.post("/login", (req, res) => {
  const username = req.body.username;
  const user = {name:username}
  const accessToken = jwt.sign(user,jwt_key)
  return res.json({token:accessToken})
});



const authenticateToken = (req,res,next)=>{
  const authHeader = req.headers['authorization']
  const token = authHeader && authHeader.split(' ')[1]
  if(token == null) return res.sendStatus(401)

    jwt.verify(token,jwt_key,(err,user)=>{
      if(err) return res.json({error:err.message})
        req.user = user;
      console.log(req.user)
      next();
    })
}

app.get("/posts", authenticateToken, (req, res) => {
  return res.json({ post: req.user?.name });
});

app.listen(PORT, () => {
  console.log("SERVER STARTED ON PORT", PORT);
});
