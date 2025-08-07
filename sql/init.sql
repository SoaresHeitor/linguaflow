-- Create the database if it doesn't exist
CREATE DATABASE IF NOT EXISTS mosalingua_clone;
USE mosalingua_clone;

-- Table for users
CREATE TABLE IF NOT EXISTS `users` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `username` VARCHAR(255) NOT NULL,
  `email` VARCHAR(255) NOT NULL UNIQUE,
  `password_hash` VARCHAR(255) NOT NULL,
  `role` ENUM('user', 'admin') NOT NULL DEFAULT 'user',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- Table for languages
CREATE TABLE IF NOT EXISTS `languages` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(100) NOT NULL UNIQUE,
  `code` VARCHAR(10) NOT NULL UNIQUE
) ENGINE=InnoDB;

-- Table for flashcards
CREATE TABLE IF NOT EXISTS `flashcards` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `language_id` INT NOT NULL,
  `word` VARCHAR(255) NOT NULL,
  `translation` VARCHAR(255) NOT NULL,
  `example_sentence` TEXT,
  `image_url` VARCHAR(255),
  `audio_url` VARCHAR(255),
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`language_id`) REFERENCES `languages`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB;

-- Table to track user progress with flashcards (many-to-many relationship)
CREATE TABLE IF NOT EXISTS `user_flashcard_progress` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `user_id` INT NOT NULL,
  `flashcard_id` INT NOT NULL,
  `status` ENUM('new', 'learning', 'mastered') NOT NULL DEFAULT 'new',
  `last_reviewed_at` TIMESTAMP,
  `next_review_at` TIMESTAMP,
  UNIQUE KEY `user_flashcard` (`user_id`, `flashcard_id`),
  FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE,
  FOREIGN KEY (`flashcard_id`) REFERENCES `flashcards`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB;

-- Table for quizzes
CREATE TABLE IF NOT EXISTS `quizzes` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `language_id` INT NOT NULL,
  `title` VARCHAR(255) NOT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`language_id`) REFERENCES `languages`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB;

-- Table for quiz questions (linking quizzes to flashcards)
CREATE TABLE IF NOT EXISTS `quiz_questions` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `quiz_id` INT NOT NULL,
  `flashcard_id` INT NOT NULL,
  FOREIGN KEY (`quiz_id`) REFERENCES `quizzes`(`id`) ON DELETE CASCADE,
  FOREIGN KEY (`flashcard_id`) REFERENCES `flashcards`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB;

-- Table to store results of quiz attempts
CREATE TABLE IF NOT EXISTS `quiz_attempts` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `user_id` INT NOT NULL,
  `quiz_id` INT NOT NULL,
  `score` INT NOT NULL,
  `total_questions` INT NOT NULL,
  `completed_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE,
  FOREIGN KEY (`quiz_id`) REFERENCES `quizzes`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB;

-- Insert some sample data
INSERT INTO `languages` (`id`, `name`, `code`) VALUES
(1, 'Portuguese', 'pt'),
(2, 'Spanish', 'es')
ON DUPLICATE KEY UPDATE name=name;

INSERT INTO `users` (`username`, `email`, `password_hash`, `role`) VALUES
('admin', 'admin@example.com', '$2a$10$f.w.a.iV/w4aH2U.Zz.M5.Lw6/qlO2Wc2/y.E.1J5.cK3l/2b0m', 'admin')
ON DUPLICATE KEY UPDATE email=email; -- a hashed 'password123'

INSERT INTO `flashcards` (`language_id`, `word`, `translation`, `example_sentence`) VALUES
(1, 'Hello', 'Olá', 'Hello, how are you?'),
(1, 'Goodbye', 'Adeus', 'Goodbye, see you tomorrow.'),
(1, 'Thank you', 'Obrigado', 'Thank you for the gift.'),
(1, 'Yes', 'Sim', 'Yes, I would like some coffee.'),
(1, 'No', 'Não', 'No, I have not seen that movie.');
