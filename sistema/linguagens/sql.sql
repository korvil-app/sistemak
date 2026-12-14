-- SISTEMA K em SQL — memória e registros do foco: documentos, agenda e serviços
CREATE TABLE IF NOT EXISTS registros (
  id INTEGER PRIMARY KEY,
  ia TEXT DEFAULT 'SISTEMA K',
  descricao TEXT,
  criado_em TEXT DEFAULT CURRENT_TIMESTAMP
);
INSERT INTO registros (descricao) VALUES ('primeiro registro do SISTEMA K');
SELECT * FROM registros WHERE ia = 'SISTEMA K';
