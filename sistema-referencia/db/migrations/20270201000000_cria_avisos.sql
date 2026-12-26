-- migrate:up
CREATE TABLE avisos (
  id         SERIAL PRIMARY KEY,
  titulo     VARCHAR(120) NOT NULL,
  texto      TEXT NOT NULL DEFAULT '',
  criado_em  TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- migrate:down
DROP TABLE avisos;
