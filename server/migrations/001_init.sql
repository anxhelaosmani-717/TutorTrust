CREATE EXTENSION IF NOT EXISTS btree_gist;

CREATE TYPE user_role AS ENUM ('student', 'tutor', 'admin');
CREATE TYPE course_status AS ENUM ('pending', 'approved', 'rejected');
CREATE TYPE session_status AS ENUM ('requested', 'confirmed', 'completed', 'cancelled', 'declined');

CREATE TABLE users (
  id            SERIAL PRIMARY KEY,
  email         TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  full_name     TEXT NOT NULL,
  role          user_role NOT NULL DEFAULT 'student',
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE courses (
  id    SERIAL PRIMARY KEY,
  code  TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL
);

CREATE TABLE tutor_courses (
  id          SERIAL PRIMARY KEY,
  tutor_id    INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  course_id   INT NOT NULL REFERENCES courses(id),
  grade       NUMERIC(4,2) NOT NULL,
  proof_path  TEXT,
  status      course_status NOT NULL DEFAULT 'pending',
  reject_note TEXT,
  UNIQUE (tutor_id, course_id)
);

CREATE TABLE sessions (
  id         SERIAL PRIMARY KEY,
  tutor_id   INT NOT NULL REFERENCES users(id),
  student_id INT NOT NULL REFERENCES users(id),
  course_id  INT NOT NULL REFERENCES courses(id),
  during     TSTZRANGE NOT NULL,
  status     session_status NOT NULL DEFAULT 'requested',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CHECK (tutor_id <> student_id),
  EXCLUDE USING gist (tutor_id WITH =, during WITH &&)
    WHERE (status IN ('requested', 'confirmed'))
);

CREATE TABLE reviews (
  id         SERIAL PRIMARY KEY,
  session_id INT NOT NULL UNIQUE REFERENCES sessions(id),
  rating     SMALLINT NOT NULL CHECK (rating BETWEEN 1 AND 5),
  comment    TEXT,
  flagged    BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE audit_log (
  id         BIGSERIAL PRIMARY KEY,
  actor_id   INT REFERENCES users(id),
  action     TEXT NOT NULL,
  entity     TEXT NOT NULL,
  entity_id  INT,
  details    JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

INSERT INTO courses (code, title) VALUES
  ('CS201', 'Data Structures'),
  ('MATH101', 'Calculus I'),
  ('CS105', 'Introduction to Programming'),
  ('SE301', 'Software Engineering');
