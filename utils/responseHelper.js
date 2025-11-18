const responseHelper = {
  sendError(res, code, message) {
    return res.status(code).json({ message, success: false });
    },
    sendData(res, itemKey, item, message = 'Success') {
        return res.status(200).json({
            message,
            [itemKey]: item,
            success: true,
        })
    }
};
module.exports = responseHelper;
