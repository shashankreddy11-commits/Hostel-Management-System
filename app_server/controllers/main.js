/* GET homepage */
const index = (req, res) => {
 res.render('index', { title: 'Hostel Management system' });
};

module.exports = {
 index
};