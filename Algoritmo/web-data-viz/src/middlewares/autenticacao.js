function validarCabecalhoUsuario(req, res, next) {
  var idUsuarioCabecalho = req.headers["x-usuario-id"];

  if (!idUsuarioCabecalho) {
    res.status(401).send("Usuário não autenticado. Header x-usuario-id ausente.");
    return;
  }

  var idUsuarioNumerico = Number(idUsuarioCabecalho);
  if (!Number.isInteger(idUsuarioNumerico) || idUsuarioNumerico <= 0) {
    res.status(401).send("Usuário não autenticado. Header x-usuario-id inválido.");
    return;
  }

  req.idUsuarioAutenticado = idUsuarioNumerico;
  next();
}

module.exports = {
  validarCabecalhoUsuario,
};
