const express = require('express')
const router = express.Router();
const Track = require('../models/Track')



router.post('/',async (req,res)=>{
    try{
        const createdTrack = await Track.create(req.body)
        res.status(201).json(createdTrack)

    }catch(error){
        res.status(500).json({err:error.message})
    }
})

router.get('/',async (req,res)=>{
    try {
        const allTracks = await Track.find()
        res.status(200).json(allTracks)
    }catch(error){
        res.status(500).json({err:error.message})
    }
})

router.get('/:id',async(req,res)=>{
    try{
        const singleTrack = await Track.findById(req.params.id)
        if(!singleTrack) throw new Error('There is no song like that')
        res.status(200).json(singleTrack)
    }catch(error){
        res.status(500).json({err: error.message})
    }
})
router.delete('/:id',async(req,res)=>{
    try{
        const deletedTrack = await Track.findByIdAndDelete(req.params.id)
        if(!deletedTrackTrack) throw new Error('There is no song like that')
        res.status(200).json({message:'Track deleted',deletedTrack})
    }catch(error){
        res.status(500).json({err: error.message})
    }
})

router.put('/:id', async(req,res)=>{
    try{
        const updatedTrack = await Track.findByIdAndUpdate(req.params.id,req.body,{
            new:true
        })
        if(!updatedTrack) throw new Error('There is no song like that')
        res.status(200).json(updatedTrack)
    }catch(error){
         res.status(500).json({err: error.message})
    }
})



module.exports= router;