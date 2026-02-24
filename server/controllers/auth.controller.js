exports.singin = async (req,res) =>{
    try {
        res.status(200).json({message:"login success "})
        
    } catch (error) {
        console.log(error);
        res.status(500).json({message:"unable to register success "})
        
    }
}
exports.registeremployee = async (req,res) =>{
    try {
        res.status(200).json({message:"register employee success "})
        
    } catch (error) {
        console.log(error);
        res.status(500).json({message:"unable to register  "})
        
    }
}
exports.sigout = async (req,res) =>{
    try {
        res.status(200).json({message:"sigout employee success "})
        
    } catch (error) {
        console.log(error);
        res.status(500).json({message:"unable to sigout  "})
        
    }
}
exports.verifyOTP = async (req,res) =>{
    try {
        res.status(200).json({message:"verifyOTP success "})
        
    } catch (error) {
        console.log(error);
        res.status(500).json({message:"unable to verifyOTP  "})
        
    }
}
exports.forgetPassword = async (req,res) =>{
    try {
        res.status(200).json({message:"forgetPassword employee success "})
        
    } catch (error) {
        console.log(error);
        res.status(500).json({message:"unable to forgetPassword success "})
        
    }
}
exports.changePassword = async (req,res) =>{
    try {
        res.status(200).json({message:"changePassword employee success "})
        
    } catch (error) {
        console.log(error);
        res.status(500).json({message:"unable to changePassword success "})
        
    }
}