import express from 'express'
import path from 'path'
import url from 'url'


const __filename= url.fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const posts=[{id:1, name:'Kareem'}, {id:2, name:'Raheem'},{id:3, name:'Rahman'}]

const app = express();
app.listen(process.env.PORT,()=>console.log(`Server is running on port ${process.env.PORT}`));

app.use(express.static(path.join(__dirname,"src","components")))

app.get('/api/users',(req,res)=>{
    const limit=req.query.limit;
    if(!isNaN(limit) && limit>0){
        res.json(posts.slice(0,limit))
    }
    res.json(posts)
})

