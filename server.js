const express = require("express")
const app = express()
const port = process.env.PORT || 3000

app.use(express.static("frontend"));

app.use(express.json());

const users = [
    {
        "id": 1,
        "name": "John Doe",
        "gender": "Male",
        "image": "john.png"
    },
    {
        "id": 2,
        "name" : "Jane Doe",
        "gender" : "Female",
        "image" : "jane.png"

    }
]


//gets all users 
app.get("/api/users", function(req,res){
  res.status(200).json(users);
});

var newid = 3;
//add a new user

app.post("/api/users", function(req,res){
  const newUser = {
    "id" : newid++,
    "name" : req.body.name,
    "gender" : req.body.gender,
    "image" : req.body.image
  }
  users.push(newUser);
  res.status(201).json({
    "message" : "User added successfully",
    newUser
  });
})

function findIndex(id){
  for(var i = 0;i < users.length;i++){
    if(users[i].id == id){
      return i;
    }
  }
  return -1;
}

app.get("/api/users/randomuser", function(req,res){
  const randomIndex = Math.floor(Math.random() * users.length);
  return res.status(200).json(users[randomIndex]);
})

app.get("/api/users/:id", function(req,res){
  const id = Number(req.params.id);
  const index = findIndex(id);
  if(index == -1){
    return res.status(404).json({
      "message" : "User not found"
    });
  } 
  //const user = users[index];
  return res.status(200).json(users[index]);
})


app.patch("/api/users/:id", function(req,res){
  const id = Number(req.params.id);
  const index = findIndex(id);
  if(index == -1){
    return res.status(404).json({
      "message" : "User not found"
    });
  }
  if(req.body.name){
    users[index].name = req.body.name;
  }
  if(req.body.gender){
    users[index].gender = req.body.gender;
  }
  if(req.body.image){
    users[index].image = req.body.image;
  }
  return res.status(200).json({
    "message" : "User updated successfully"
  });
})


app.delete("/api/users/:id", function(req,res){
  const id = Number(req.params.id);
  const index = findIndex(id);
  if(index == -1){
    return res.status(404).json({
      "message" : "User not found"
    });
  }
  users.splice(index,1);
  return res.status(200).json({
    "message" : "User deleted successfully"
  });
})

app.listen(port, function() {
  console.log("Server is running on http://localhost:" + port);
})