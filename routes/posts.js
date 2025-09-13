const express = require("express")
const router = express.Router();

let posts = [
  { id: 1, title: "post" },
  { id: 2, title: "post" },
  { id: 3, title: "post" },
];


router.get('/', (req, res) => {
    console.log(req.query)
    const limit = parseInt(req.query.limit);
    if(!isNaN(limit) && limit > 0){
      return  res.status(200).json(posts.slice(0,limit))
    }
     
    res.status(200).json(posts)

});

router.get('/:id', (req, res) => {

  const id = parseInt(req.params.id);
  console.log(req.params.id);

  const post =  posts.find((post) => post.id == id)

  if(!post){
    res.status(200).json({message : "post Not found"})
 
}else{
    res.status(200).json(post);
}
});

module.exports = router;