-- Create authentication tables manually (no Django migrations)

CREATE TABLE IF NOT EXISTS hackathon_appuser (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    team_no INT UNSIGNED UNIQUE NULL,
    username VARCHAR(150) UNIQUE NOT NULL,
    email VARCHAR(254) UNIQUE NULL,
    phone VARCHAR(32) UNIQUE NULL,
    password_salt_b64 VARCHAR(64) NOT NULL,
    password_hash_b64 VARCHAR(128) NOT NULL,
    password_iterations INT UNSIGNED NOT NULL,
    is_active TINYINT(1) NOT NULL DEFAULT 1,
    created_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    updated_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6)
);

CREATE TABLE IF NOT EXISTS hackathon_appusermember (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    member_id VARCHAR(64) UNIQUE NULL,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(254) NULL,
    phone VARCHAR(32) NOT NULL,
    created_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    updated_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
    FOREIGN KEY (user_id) REFERENCES hackathon_appuser(id) ON DELETE CASCADE,
    UNIQUE KEY uniq_member_phone_per_team (user_id, phone)
);

CREATE INDEX hackathon_a_user_id_b12360_idx ON hackathon_appusermember(user_id, phone);

CREATE TABLE IF NOT EXISTS hackathon_authsession (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    member_id BIGINT NULL,
    token_hash VARCHAR(64) UNIQUE NOT NULL,
    created_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    expires_at DATETIME(6) NOT NULL,
    revoked_at DATETIME(6) NULL,
    FOREIGN KEY (user_id) REFERENCES hackathon_appuser(id) ON DELETE CASCADE,
    FOREIGN KEY (member_id) REFERENCES hackathon_appusermember(id) ON DELETE CASCADE
);

CREATE INDEX hackathon_a_user_id_9809eb_idx ON hackathon_authsession(user_id, expires_at);
CREATE INDEX hackathon_a_member__b32262_idx ON hackathon_authsession(member_id, expires_at);

CREATE TABLE IF NOT EXISTS hackathon_otpchallenge (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    identifier VARCHAR(255) NOT NULL,
    member_id BIGINT NULL,
    created_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    expires_at DATETIME(6) NOT NULL,
    consumed_at DATETIME(6) NULL,
    FOREIGN KEY (member_id) REFERENCES hackathon_appusermember(id) ON DELETE CASCADE
);

CREATE INDEX hackathon_o_identif_991a6d_idx ON hackathon_otpchallenge(identifier, expires_at);
CREATE INDEX hackathon_o_member__3c5c05_idx ON hackathon_otpchallenge(member_id, expires_at);
CREATE INDEX hackathon_o_expires_3a37f9_idx ON hackathon_otpchallenge(expires_at);
