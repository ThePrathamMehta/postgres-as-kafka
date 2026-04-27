DROP TABLE IF EXISTS jobs;
DROP TYPE IF EXISTS job_status;

CREATE TYPE job_status AS ENUM ('pending', 'processing', 'completed', 'failed');

CREATE TABLE jobs (
    id BIGSERIAL PRIMARY KEY,
    task_type TEXT NOT NULL,
    payload JSONB NOT NULL,
    status job_status NOT NULL DEFAULT 'pending',
    attempts INT NOT NULL DEFAULT 0,    
    max_attempts INT NOT NULL DEFAULT 3,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
    CHECK (
    status IN ('pending', 'processing', 'completed', 'failed')
    )
);

-- SEED DATA
INSERT INTO jobs (task_type, payload)
VALUES (
        'send_email',
        '{"user_id": 100, "email": "admin1@gmail.com"}'
    ),
    (
        'send_email',
        '{"user_id": 101, "email": "admin2@gmail.com"}'
    ),
    (
        'send_email',
        '{"user_id": 102, "email": "admin3@gmail.com"}'
    ),
    (
        'send_email',
        '{"user_id": 103, "email": "admin4@gmail.com"}'
    );