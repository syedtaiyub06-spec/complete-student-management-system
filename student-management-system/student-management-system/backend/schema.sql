CREATE DATABASE IF NOT EXISTS student_db;
USE student_db;

CREATE TABLE IF NOT EXISTS students (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  name        VARCHAR(100) NOT NULL,
  email       VARCHAR(120) NOT NULL UNIQUE,
  phone       VARCHAR(15)  NOT NULL,
  course      VARCHAR(100) NOT NULL,
  year        TINYINT      NOT NULL,
  created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

INSERT INTO students (name, email, phone, course, year) VALUES
 ('Arun Kumar',  'arun@example.com',  '9876543210', 'B.Tech CSE',  3),
 ('Priya Devi',  'priya@example.com', '9123456780', 'B.Sc Maths',  2),
 ('Karthik Raj', 'karthik@example.com','9988776655', 'BCA',         1);
