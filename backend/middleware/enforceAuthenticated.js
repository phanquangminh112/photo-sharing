async function enforceAuthenticated(req, res, next) {
  const user_id = req.session.user_id;
  if (user_id == null) {
    res.status(401).send({ error: "Not logged in" });
  } else {
    next();
  }
}

module.exports = { enforceAuthenticated };
