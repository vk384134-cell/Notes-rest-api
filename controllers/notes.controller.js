let notes=[

];


// get notes
 const getallNotes=(req,res)=>{
    res.status(200).json(notes)
 };
//  get notes by Id
 const getNotesId=(req,res)=>{
    const note = notes.find(data=>data.id===Number(req.params.id))
    if(!note){
        return res.status(404).json({message:"not found"})
    }
    res.status(200).json(note)
 };

//  create notes
 const createNotes=(req,res)=>{
    const{title,content,category}=req.body;
    if(!title||!content||!category){
        return res.status(400).json({message:"all fields reqiured"})
    }
    const newNote={
        id:Date.now(),
        title,
        content,
        category
    }
    notes.push(newNote)
    res.status(200).json({message:"created sucessfully"})
 };
//  update notes
const updateNotes=(req,res)=>{
    const note=notes.find(data=>data.id===Number(req.params.id))
    if(!note){
        return res.status(404).json({message:"not found"})
    }
    const {title,content,category}=req.body
    note.title=title||note.title,
    note.content=content||note.content,
    note.category=category||note.category
    res.status(201).json({message:"updated sucessfully"})
}
// delete notes
const deleteNotes=(req,res)=>{
    const note=notes.find(data=>data.id===Number(req.params.id))

    if(!note){
        return res.status(404).json({message:"not found"})
    }
    notes=notes.filter(data=>data.id!==Number(req.params.id))
    res.status(200).json({message:"deleted"})
}
module.exports={
    getallNotes,getNotesId,createNotes,updateNotes,deleteNotes
}