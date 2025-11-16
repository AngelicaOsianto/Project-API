module.exports = function logger(req, res, next) {
    const timestamp = Math.floor(Date.now() / 1000);
    console.log(`[${timestamp}] ${req.method} ${req.url}`);
    next();
};
