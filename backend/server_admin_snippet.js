const bcrypt = require('bcrypt');
// Cria usuário admin padrão automaticamente
(async () => {
  const existing = await db.get('SELECT * FROM users WHERE email = ?', ['admin@proteger.com']);
  if (!existing) {
    const hashed = await bcrypt.hash('123456', 10);
    await db.run('INSERT INTO users (name,email,password,role,school) VALUES (?,?,?,?,?)',
      ['Admin', 'admin@proteger.com', hashed, 'admin', 'Todas']);
    console.log('Usuário admin criado: admin@proteger.com / senha: 123456');
  }
})();