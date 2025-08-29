exports.getError = (req, res, next) => {
 res.status(404).render('error', {pageTitle: 'Page Not Found', CurrentPage: 'error', isLoggedIn: 'req.isLoggedIn',              user: req.session.user});
}