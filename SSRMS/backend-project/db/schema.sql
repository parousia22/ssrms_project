-- ============================================
-- SSRMS - School Student Results Management System
-- Database: ssrms
-- ============================================

CREATE DATABASE IF NOT EXISTS ssrms;
USE ssrms;

-- Users table (for login/register)
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  firstname VARCHAR(100) NOT NULL,
  lastname VARCHAR(100) NOT NULL,
  username VARCHAR(100) NOT NULL UNIQUE,
  gender ENUM('Male','Female') NOT NULL,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Class table
CREATE TABLE IF NOT EXISTS class (
  classCode VARCHAR(20) PRIMARY KEY,
  className VARCHAR(100) NOT NULL,
  classTeacher VARCHAR(100) NOT NULL,
  academicYear VARCHAR(20) NOT NULL
);

-- Student table
CREATE TABLE IF NOT EXISTS student (
  studentID INT AUTO_INCREMENT PRIMARY KEY,
  firstName VARCHAR(100) NOT NULL,
  lastName VARCHAR(100) NOT NULL,
  gender ENUM('Male','Female') NOT NULL,
  dateOfBirth DATE NOT NULL,
  classCode VARCHAR(20) NOT NULL,
  FOREIGN KEY (classCode) REFERENCES class(classCode) ON DELETE CASCADE
);

-- Result table
CREATE TABLE IF NOT EXISTS result (
  resultID INT AUTO_INCREMENT PRIMARY KEY,
  mathsMark DECIMAL(5,2) NOT NULL,
  scienceMark DECIMAL(5,2) NOT NULL,
  englishMark DECIMAL(5,2) NOT NULL,
  kinyarwandaMark DECIMAL(5,2) NOT NULL,
  socialsMark DECIMAL(5,2) NOT NULL,
  term VARCHAR(20) NOT NULL,
  totalMarks DECIMAL(6,2) GENERATED ALWAYS AS (mathsMark + scienceMark + englishMark + kinyarwandaMark + socialsMark) STORED,
  percentage DECIMAL(5,2) GENERATED ALWAYS AS ((mathsMark + scienceMark + englishMark + kinyarwandaMark + socialsMark) / 5) STORED,
  grade VARCHAR(2) NOT NULL,
  studentID INT NOT NULL,
  classCode VARCHAR(20) NOT NULL,
  FOREIGN KEY (studentID) REFERENCES student(studentID) ON DELETE CASCADE,
  FOREIGN KEY (classCode) REFERENCES class(classCode) ON DELETE CASCADE
);
