CREATE TABLE IF NOT EXISTS categories (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL
);

CREATE TABLE IF NOT EXISTS blogs (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    excerpt TEXT,
    content TEXT NOT NULL,
    author VARCHAR(100),

    category_id INTEGER,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_category
        FOREIGN KEY(category_id)
        REFERENCES categories(id)
);

INSERT INTO categories (name)
VALUES
('Technology'),
('Business'),
('Education');

INSERT INTO blogs
(title, excerpt, content, author, category_id)
VALUES

(
'Introduction to Microservices',
'Learn microservices',
'Content of microservices article',
'Surya',
1
),

(
'Docker Basics',
'Learn Docker',
'Content of docker article',
'Surya',
1
),

(
'Startup Marketing',
'Marketing tips',
'Content of marketing article',
'Surya',
2
);