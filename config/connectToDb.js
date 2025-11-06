const { default: mongoose } =  require("mongoose")

module.exports  =  async () => {
	try {
		await  mongoose.connect("აქ თქვენი ლინკი")
		console.log('connected successfully')
	} catch (error) {
		console.log(error, "cound not connect mongoDb")
	}
}