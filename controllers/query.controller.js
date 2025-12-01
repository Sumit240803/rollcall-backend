const supabaseClient = require("../lib/supabase");

const postQuery = async(req,res)=>{
    try {
        const {email , college} = req.body;
        if(!email || !college){
            return res.status(400).json({message:"Email and College are required"});
        }
        const {data, error} = await supabaseClient.from("user_colleges_queries").insert({
            email,
            college
        }).select().single();
        if(error){
            return res.status(500).json({message:"Error inserting query", error});
        }
        return res.status(200).json({message:"Query inserted successfully", data});
    } catch (error) {
        console.error("Error in postQuery:", error);
        return res.status(500).json({message:"Internal Server Error", error});
    }
}

const getQueries = async(req,res)=>{
    try {
        const {data, error} = await supabaseClient.from("user_colleges_queries").select("*");
        if(error){
            return res.status(500).json({message:"Error fetching queries", error});
        }
        return res.status(200).json({message:"Queries fetched successfully", data});
    } catch (error) {
        console.error("Error in getQueries:", error);
        return res.status(500).json({message:"Internal Server Error", error});
    }
}

module.exports = {
    postQuery,
    getQueries
}