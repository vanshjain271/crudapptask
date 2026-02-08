
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

mongoose.connect('mongodb://127.0.0.1:27017/todoDB')
.then(()=>console.log("MongoDB connected"))
.catch(err=>console.log(err));

const Task = mongoose.model('Task', {
  title: String,
  completed: Boolean
});

app.get('/api/tasks', async (req,res)=>{
  res.json(await Task.find());
});

app.post('/api/tasks', async (req,res)=>{
  const task = await Task.create({title:req.body.title, completed:false});
  res.json(task);
});

app.put('/api/tasks/:id', async (req,res)=>{
  const task = await Task.findByIdAndUpdate(req.params.id, req.body, {new:true});
  res.json(task);
});

app.delete('/api/tasks/:id', async (req,res)=>{
  await Task.findByIdAndDelete(req.params.id);
  res.json({success:true});
});

const PORT = 3000;
app.listen(PORT, ()=>console.log(`Server running on http://localhost:${PORT}`));
