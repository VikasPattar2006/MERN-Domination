CREATE DATABASE IF NOT EXISTS course_management_db;
USE course_management_db;

CREATE TABLE users (
    user_id INT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    phone VARCHAR(15),
    designation VARCHAR(100),
    role ENUM(
        'ADMIN',
        'COORDINATOR',
        'STAFF'
    ) NOT NULL,
    status ENUM(
        'ACTIVE',
        'INACTIVE'
    ) NOT NULL DEFAULT 'INACTIVE'
);

CREATE TABLE courses (
    course_id INT PRIMARY KEY,
    course_name VARCHAR(150) NOT NULL,
    description TEXT,
    start_date DATE NOT NULL,
    end_date DATE,
    total_planned_hours DECIMAL(8,2) NOT NULL,
    status ENUM(
        'UPCOMING',
        'ONGOING',
        'COMPLETED'
    ) DEFAULT 'UPCOMING',

    CONSTRAINT chk_course_dates
        CHECK (end_date >= start_date),

    CONSTRAINT chk_course_hours
        CHECK (total_planned_hours > 0)
);

CREATE TABLE modules (
    module_id INT PRIMARY KEY,
    course_id INT NOT NULL,
    module_name VARCHAR(150) NOT NULL,
    description TEXT,
    planned_hours DECIMAL(8,2),
    status ENUM(
        'UPCOMING',
        'ONGOING',
        'COMPLETED'
    ) DEFAULT 'UPCOMING',
    CONSTRAINT fk_module_course
        FOREIGN KEY (course_id)
        REFERENCES courses(course_id)
        ON UPDATE CASCADE
        ON DELETE CASCADE,

    CONSTRAINT check_module_hours
        CHECK (planned_hours > 0),

    CONSTRAINT unique_course_module
        UNIQUE (course_id, module_id)
);

CREATE TABLE schedules (
    schedule_id INT PRIMARY KEY,
    course_id INT NOT NULL,
    module_id INT NOT NULL,
    staff_id INT NOT NULL,
    schedule_date DATE NOT NULL,
    start_time TIME NOT NULL,
    end_time TIME,
    session_type ENUM(
        'THEORY',
        'PRACTICAL'
    ) DEFAULT 'THEORY',
    topic VARCHAR(255),
    status ENUM(
        'PENDING',
        'APPROVED'
    ) DEFAULT 'PENDING',
    created_by INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_schedule_course
        FOREIGN KEY (course_id)
        REFERENCES courses(course_id)
        ON UPDATE CASCADE
        ON DELETE CASCADE,

    CONSTRAINT fk_schedule_module
        FOREIGN KEY (course_id, module_id)
        REFERENCES modules(course_id, module_id)
        ON UPDATE CASCADE
        ON DELETE CASCADE,

    CONSTRAINT fk_schedule_staff
        FOREIGN KEY (staff_id)
        REFERENCES users(user_id)
        ON UPDATE CASCADE
        ON DELETE CASCADE,

    CONSTRAINT fk_schedule_creator
        FOREIGN KEY (created_by)
        REFERENCES users(user_id)
        ON UPDATE CASCADE
        ON DELETE CASCADE,

    CONSTRAINT check_schedule_time
        CHECK (end_time > start_time)
);

CREATE TABLE teaching_logs (
    log_id INT PRIMARY KEY,
    schedule_id INT NOT NULL,
    staff_id INT NOT NULL,
    topics_covered TEXT NOT NULL,
    actual_start_time TIME NOT NULL,
    actual_end_time TIME,
    hours_completed DECIMAL(5,2) NOT NULL,
    remarks TEXT,
    status ENUM(
        'PENDING',
        'APPROVED',
        'REJECTED'
    ) DEFAULT 'PENDING',
    reviewed_by INT,
    rejection_reason TEXT,
    reviewed_at TIMESTAMP NULL,
    submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT fk_log_schedule
        FOREIGN KEY (schedule_id)
        REFERENCES schedules(schedule_id)
        ON UPDATE CASCADE
        ON DELETE CASCADE,

    CONSTRAINT fk_log_staff
        FOREIGN KEY (staff_id)
        REFERENCES users(user_id)
        ON UPDATE CASCADE
        ON DELETE CASCADE,

    CONSTRAINT fk_log_reviewer
        FOREIGN KEY (reviewed_by)
        REFERENCES users(user_id)
        ON UPDATE CASCADE
        ON DELETE CASCADE,

    CONSTRAINT check_log_hours
        CHECK (hours_completed >= 0),

    CONSTRAINT check_log_time
        CHECK (actual_end_time > actual_start_time)
);