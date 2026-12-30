CREATE DATABASE IF NOT EXISTS student_roles;
USE student_roles;

CREATE TABLE IF NOT EXISTS roles (
  id   INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS students (
  id      INT AUTO_INCREMENT PRIMARY KEY,
  name    VARCHAR(100) NOT NULL,
  email   VARCHAR(100) NOT NULL UNIQUE,
  course  VARCHAR(100) NOT NULL,
  role_id INT NOT NULL,
  FOREIGN KEY (role_id) REFERENCES roles(id)
);

INSERT IGNORE INTO roles (id, name) VALUES
  (1, 'Student'), (2, 'Class Representative'), (3, 'Club Coordinator'), (4, 'Sports Captain');

INSERT IGNORE INTO students (id, name, email, course, role_id) VALUES
  (1, 'Asha Sample', 'asha@example.com', 'B.Sc Computer Science', 2),
  (2, 'Ravi Sample', 'ravi@example.com', 'BCA', 1),
  (3, 'Meena Sample', 'meena@example.com', 'B.Tech IT', 3);
