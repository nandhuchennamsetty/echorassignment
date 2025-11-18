const TransformService = require("../services/TransformServices");
const responseHelper = require("../utils/responseHelper");

const TransformController = {
    createTrasnformData: async (req, res) => {
        try {
            const { sentence } = req.body;
            let data = await TransformService.transformSentence(sentence);
            if (data.err) {
                throw {err: data.err,msg: data.msg};
            } else {
                return responseHelper.sendData(res, 'data', data);
            }
        } catch (error) {
            console.log(error);
            return responseHelper.sendError(res, 500, 'Internal Server Error');
        }
    },
    
};

module.exports = TransformController;