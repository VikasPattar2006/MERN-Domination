CREATE DATABASE course_management_db;
USE course_management_db;

CREATE TABLE users (
  user_id      INT AUTO_INCREMENT PRIMARY KEY,
  name         VARCHAR(100) NOT NULL,
  email        VARCHAR(100) NOT NULL UNIQUE,
  password     VARCHAR(255) NOT NULL,  
  phone        VARCHAR(15),
  designation  VARCHAR(100),
  role         ENUM('ADMIN','STAFF') NOT NULL DEFAULT 'STAFF',
  status       ENUM('Active','Inactive') NOT NULL DEFAULT 'Active'
);

CREATE TABLE courses (
  course_id           INT AUTO_INCREMENT PRIMARY KEY,
  course_name         VARCHAR(150) NOT NULL,
  description         TEXT,
  start_date          DATE NOT NULL,
  end_date            DATE NOT NULL,
  total_planned_hours DECIMAL(8,2) NOT NULL,
  status              ENUM('upcoming','ongoing','completed') NOT NULL DEFAULT 'upcoming',
  
  CONSTRAINT chk_course_dates CHECK (end_date > start_date),
  CONSTRAINT chk_course_hours CHECK (total_planned_hours > 0)
);

CREATE TABLE modules (
  module_id     INT AUTO_INCREMENT PRIMARY KEY,
  course_id     INT NOT NULL,
  module_name   VARCHAR(150) NOT NULL,
  description   TEXT,
  planned_hours DECIMAL(8,2) NOT NULL,
  status        ENUM('upcoming','ongoing','completed') NOT NULL DEFAULT 'upcoming',
  
  UNIQUE KEY uq_module_course (module_id, course_id),
  FOREIGN KEY (course_id) REFERENCES courses(course_id),
  CONSTRAINT chk_module_hours CHECK (planned_hours > 0)
);

CREATE TABLE weekly_schedules (
  weekly_schedule_id INT AUTO_INCREMENT PRIMARY KEY,
  course_id    INT NOT NULL,
  module_id    INT NOT NULL,
  start_date   DATE NOT NULL,
  end_date     DATE NOT NULL,
  working_days SET('monday','tuesday','wednesday','thursday','friday','saturday','sunday') NOT NULL,
  created_by   INT NOT NULL,
  created_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  
  FOREIGN KEY (module_id, course_id) REFERENCES modules(module_id, course_id),
  FOREIGN KEY (created_by) REFERENCES users(user_id),
  CONSTRAINT chk_week_range CHECK (DATEDIFF(end_date, start_date) BETWEEN 0 AND 6),
  CONSTRAINT chk_week_days CHECK (working_days <> '')
);

CREATE TABLE schedules (
  schedule_id        INT AUTO_INCREMENT PRIMARY KEY,
  weekly_schedule_id INT,
  course_id     INT NOT NULL,
  module_id     INT NOT NULL,
  schedule_date DATE NOT NULL,
  start_time    TIME NOT NULL,
  end_time      TIME NOT NULL,
  session_type  ENUM('theory','lab','practical') NOT NULL,
  topic         VARCHAR(255),
  status        ENUM('scheduled','completed','missed','cancelled') NOT NULL DEFAULT 'scheduled',
  created_by    INT NOT NULL,
  created_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

  FOREIGN KEY (weekly_schedule_id) REFERENCES weekly_schedules(weekly_schedule_id) ON DELETE CASCADE,
  FOREIGN KEY (module_id, course_id) REFERENCES modules(module_id, course_id),
  FOREIGN KEY (created_by) REFERENCES users(user_id),
  CONSTRAINT chk_schedule_time CHECK (end_time > start_time)
);


CREATE TABLE schedule_staff (
  schedule_id INT NOT NULL,
  staff_id    INT NOT NULL,
  
  PRIMARY KEY (schedule_id, staff_id),
  FOREIGN KEY (schedule_id) REFERENCES schedules(schedule_id) ON DELETE CASCADE,
  FOREIGN KEY (staff_id) REFERENCES users(user_id)
);

CREATE TABLE teaching_logs (
  log_id            INT AUTO_INCREMENT PRIMARY KEY,
  schedule_id       INT NOT NULL,
  staff_id          INT NOT NULL,
  topics_covered    TEXT NOT NULL,
  actual_start_time TIME NOT NULL,
  actual_end_time   TIME NOT NULL,
  hours_completed   DECIMAL(5,2) NOT NULL,
  remarks           TEXT,
  status            ENUM('pending','approved','rejected') NOT NULL DEFAULT 'pending',
  reviewed_by       INT,
  rejection_reason  TEXT,
  reviewed_at       TIMESTAMP NULL,
  submitted_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at        TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  UNIQUE KEY uq_log_staff (schedule_id, staff_id),
  FOREIGN KEY (schedule_id, staff_id) REFERENCES schedule_staff(schedule_id, staff_id),
  FOREIGN KEY (reviewed_by) REFERENCES users(user_id),
  
  CONSTRAINT chk_log_time CHECK (actual_end_time > actual_start_time),
  CONSTRAINT chk_log_hours CHECK (hours_completed > 0 AND hours_completed <= 24),
  
  CONSTRAINT chk_log_review CHECK (
    (status = 'pending' AND reviewed_by IS NULL AND reviewed_at IS NULL) OR
    (status <> 'pending' AND reviewed_by IS NOT NULL AND reviewed_at IS NOT NULL)),
  CONSTRAINT chk_log_reason CHECK (
    (status = 'rejected' AND rejection_reason IS NOT NULL AND CHAR_LENGTH(TRIM(rejection_reason)) > 0) OR
    (status <> 'rejected' AND rejection_reason IS NULL))
);




INSERT INTO users (user_id, name, email, password, phone, designation, role, status) VALUES
(1,'Admin','admin@example.com','replace_with_hash','9876500001','Coordinator','ADMIN','Active'),
(2,'Shreyas','shreyas@example.com','replace_with_hash','9876500002','Teaching Staff','STAFF','Active'),
(3,'Anita','anita@example.com','replace_with_hash','9876500003','Lab Assistant','STAFF','Active'),
(4,'Rahul','rahul@example.com','replace_with_hash','9876500004','Teaching Staff','STAFF','Active'),
(5,'Meera','meera@example.com','replace_with_hash','9876500005','Teaching Staff','STAFF','Active');

INSERT INTO courses (course_id, course_name, description, start_date, end_date, total_planned_hours, status) VALUES
(1,'MERN Stack Development','Complete MERN course','2027-01-04','2027-03-31',120,'upcoming'),
(2,'Java Programming','Core and advanced Java','2027-01-04','2027-03-31',90,'upcoming'),
(3,'Python Programming','Python basics','2027-01-04','2027-02-28',60,'upcoming'),
(4,'Data Structures','DSA course','2027-01-04','2027-03-31',80,'upcoming'),
(5,'Cloud Computing','Cloud fundamentals','2027-01-04','2027-02-28',45,'upcoming');

INSERT INTO modules (module_id, course_id, module_name, description, planned_hours, status) VALUES
(1,1,'Introduction to React','Components',25,'upcoming'),
(2,2,'OOP in Java','Classes and objects',20,'upcoming'),
(3,3,'Python Basics','Syntax and types',15,'upcoming'),
(4,4,'Linked Lists','Linear structures',12,'upcoming'),
(5,5,'Virtualization','VMs and containers',10,'upcoming');

INSERT INTO weekly_schedules (weekly_schedule_id, course_id, module_id, start_date, end_date, working_days, created_by) VALUES
(1,1,1,'2027-01-04','2027-01-09','monday',1),
(2,2,2,'2027-01-04','2027-01-09','tuesday',1),
(3,3,3,'2027-01-04','2027-01-09','wednesday',1),
(4,4,4,'2027-01-04','2027-01-09','thursday',1),
(5,5,5,'2027-01-04','2027-01-09','friday',1);

INSERT INTO schedules (schedule_id, weekly_schedule_id, course_id, module_id, schedule_date, start_time, end_time, session_type, topic, status, created_by) VALUES
(1,1,1,1,'2027-01-04','10:00','12:00','theory','React Components','completed',1),
(2,2,2,2,'2027-01-05','10:00','12:00','theory','Classes','completed',1),
(3,3,3,3,'2027-01-06','14:00','16:00','lab','Data Types','scheduled',1),
(4,4,4,4,'2027-01-07','10:00','12:00','practical','Linked List Operations','scheduled',1),
(5,5,5,5,'2027-01-08','14:00','16:00','lab','Docker Basics','scheduled',1);

INSERT INTO schedule_staff (schedule_id, staff_id) VALUES
(1,2),(2,3),(3,4),(4,5),(5,2);

INSERT INTO teaching_logs (log_id, schedule_id, staff_id, topics_covered, actual_start_time, actual_end_time, hours_completed, remarks, status, reviewed_by, rejection_reason, reviewed_at) VALUES
(1,1,2,'Components and props','10:00','12:00',2,'Done','approved',1,NULL,'2027-01-04 17:00:00'),
(2,2,3,'Classes and objects','10:00','12:00',2,NULL,'approved',1,NULL,'2027-01-05 17:00:00'),
(3,3,4,'Data types','14:00','16:00',2,NULL,'pending',NULL,NULL,NULL),
(4,4,5,'Insertion and deletion','10:00','12:00',2,NULL,'rejected',1,'Add more detail','2027-01-07 17:00:00'),
(5,5,2,'Docker images','14:00','16:00',2,NULL,'pending',NULL,NULL,NULL);


