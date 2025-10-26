-- Schema bazei de date pentru platforma Meserias
-- Compatibilă cu PostgreSQL, MySQL, SQLite

-- Tabelul pentru utilizatori
CREATE TABLE users (
    id VARCHAR(36) PRIMARY KEY DEFAULT (UUID()),
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    phone VARCHAR(20),
    role ENUM('client', 'admin', 'contractor') DEFAULT 'client',
    password_hash VARCHAR(255), -- pentru autentificare
    email_verified BOOLEAN DEFAULT FALSE,
    phone_verified BOOLEAN DEFAULT FALSE,
    profile_image_url VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    INDEX idx_email (email),
    INDEX idx_role (role),
    INDEX idx_created_at (created_at)
);

-- Tabelul pentru cereri de renovări
CREATE TABLE renovation_requests (
    id VARCHAR(36) PRIMARY KEY DEFAULT (UUID()),
    user_id VARCHAR(36) NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    category ENUM(
        'bathroom', 'kitchen', 'living-room', 'bedroom', 'basement', 
        'attic', 'exterior', 'plumbing', 'electrical', 'flooring', 
        'painting', 'roofing', 'windows', 'doors', 'complete-renovation', 'other'
    ) NOT NULL,
    
    -- Buget
    budget_min DECIMAL(12,2) NOT NULL,
    budget_max DECIMAL(12,2) NOT NULL,
    budget_currency ENUM('RON', 'EUR') DEFAULT 'RON',
    
    -- Locație
    location_city VARCHAR(100) NOT NULL,
    location_address TEXT NOT NULL,
    location_postal_code VARCHAR(10),
    location_coordinates POINT, -- pentru geolocalizare
    
    -- Cronogramă
    timeline_start_date DATE,
    timeline_end_date DATE,
    timeline_urgency ENUM('low', 'medium', 'high') DEFAULT 'medium',
    
    -- Specificații
    specifications_area DECIMAL(8,2), -- în metri pătrați
    specifications_rooms INTEGER,
    specifications_floors INTEGER DEFAULT 1,
    specifications_materials JSON, -- array de materiale
    specifications_special_requirements TEXT,
    
    -- Status și metadata
    status ENUM('draft', 'submitted', 'in-review', 'active', 'completed', 'cancelled') DEFAULT 'draft',
    priority INTEGER DEFAULT 0, -- pentru sortare în admin
    estimated_duration INTEGER, -- în zile
    actual_duration INTEGER, -- în zile (după finalizare)
    
    -- Timestamps
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    submitted_at TIMESTAMP NULL,
    completed_at TIMESTAMP NULL,
    
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    
    INDEX idx_user_id (user_id),
    INDEX idx_category (category),
    INDEX idx_status (status),
    INDEX idx_location_city (location_city),
    INDEX idx_budget_range (budget_min, budget_max),
    INDEX idx_timeline_urgency (timeline_urgency),
    INDEX idx_created_at (created_at),
    INDEX idx_submitted_at (submitted_at),
    FULLTEXT idx_search (title, description, location_address)
);

-- Tabelul pentru oferte
CREATE TABLE offers (
    id VARCHAR(36) PRIMARY KEY DEFAULT (UUID()),
    request_id VARCHAR(36) NOT NULL,
    contractor_id VARCHAR(36) NOT NULL,
    
    -- Preț
    price_amount DECIMAL(12,2) NOT NULL,
    price_currency ENUM('RON', 'EUR') DEFAULT 'RON',
    price_includes_vat BOOLEAN DEFAULT TRUE,
    
    -- Cronogramă
    timeline_estimated_start DATE,
    timeline_estimated_duration INTEGER NOT NULL, -- în zile
    timeline_milestones JSON, -- array de etape
    
    -- Detalii ofertă
    description TEXT NOT NULL,
    materials_included JSON, -- array de materiale incluse
    materials_excluded JSON, -- array de materiale excluse
    materials_notes TEXT,
    
    -- Garanție
    warranty_duration INTEGER, -- în luni
    warranty_description TEXT,
    
    -- Status și metadata
    status ENUM('pending', 'accepted', 'rejected', 'expired') DEFAULT 'pending',
    is_featured BOOLEAN DEFAULT FALSE, -- pentru oferte promovate
    admin_notes TEXT, -- note interne admin
    
    -- Timestamps
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    expires_at TIMESTAMP, -- data expirării ofertei
    accepted_at TIMESTAMP NULL,
    rejected_at TIMESTAMP NULL,
    
    FOREIGN KEY (request_id) REFERENCES renovation_requests(id) ON DELETE CASCADE,
    FOREIGN KEY (contractor_id) REFERENCES users(id) ON DELETE CASCADE,
    
    INDEX idx_request_id (request_id),
    INDEX idx_contractor_id (contractor_id),
    INDEX idx_status (status),
    INDEX idx_price_amount (price_amount),
    INDEX idx_created_at (created_at),
    INDEX idx_expires_at (expires_at),
    UNIQUE KEY unique_request_contractor (request_id, contractor_id)
);

-- Tabelul pentru atașamente (imagini, documente)
CREATE TABLE attachments (
    id VARCHAR(36) PRIMARY KEY DEFAULT (UUID()),
    request_id VARCHAR(36),
    offer_id VARCHAR(36),
    file_name VARCHAR(255) NOT NULL,
    file_url VARCHAR(500) NOT NULL,
    file_type VARCHAR(100) NOT NULL,
    file_size INTEGER NOT NULL, -- în bytes
    mime_type VARCHAR(100),
    uploaded_by VARCHAR(36) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (request_id) REFERENCES renovation_requests(id) ON DELETE CASCADE,
    FOREIGN KEY (offer_id) REFERENCES offers(id) ON DELETE CASCADE,
    FOREIGN KEY (uploaded_by) REFERENCES users(id) ON DELETE CASCADE,
    
    INDEX idx_request_id (request_id),
    INDEX idx_offer_id (offer_id),
    INDEX idx_uploaded_by (uploaded_by),
    INDEX idx_file_type (file_type)
);

-- Tabelul pentru mesaje/comunicare
CREATE TABLE messages (
    id VARCHAR(36) PRIMARY KEY DEFAULT (UUID()),
    request_id VARCHAR(36) NOT NULL,
    sender_id VARCHAR(36) NOT NULL,
    recipient_id VARCHAR(36) NOT NULL,
    subject VARCHAR(255),
    content TEXT NOT NULL,
    message_type ENUM('question', 'answer', 'offer_update', 'status_change', 'general') DEFAULT 'general',
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (request_id) REFERENCES renovation_requests(id) ON DELETE CASCADE,
    FOREIGN KEY (sender_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (recipient_id) REFERENCES users(id) ON DELETE CASCADE,
    
    INDEX idx_request_id (request_id),
    INDEX idx_sender_id (sender_id),
    INDEX idx_recipient_id (recipient_id),
    INDEX idx_is_read (is_read),
    INDEX idx_created_at (created_at)
);

-- Tabelul pentru recenzii și evaluări
CREATE TABLE reviews (
    id VARCHAR(36) PRIMARY KEY DEFAULT (UUID()),
    request_id VARCHAR(36) NOT NULL,
    contractor_id VARCHAR(36) NOT NULL,
    client_id VARCHAR(36) NOT NULL,
    rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
    title VARCHAR(255),
    comment TEXT,
    is_public BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (request_id) REFERENCES renovation_requests(id) ON DELETE CASCADE,
    FOREIGN KEY (contractor_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (client_id) REFERENCES users(id) ON DELETE CASCADE,
    
    INDEX idx_request_id (request_id),
    INDEX idx_contractor_id (contractor_id),
    INDEX idx_client_id (client_id),
    INDEX idx_rating (rating),
    INDEX idx_created_at (created_at),
    UNIQUE KEY unique_request_review (request_id, client_id)
);

-- Tabelul pentru notificări
CREATE TABLE notifications (
    id VARCHAR(36) PRIMARY KEY DEFAULT (UUID()),
    user_id VARCHAR(36) NOT NULL,
    type ENUM('new_offer', 'offer_accepted', 'offer_rejected', 'status_change', 'message', 'reminder') NOT NULL,
    title VARCHAR(255) NOT NULL,
    content TEXT NOT NULL,
    data JSON, -- date suplimentare pentru notificare
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    
    INDEX idx_user_id (user_id),
    INDEX idx_type (type),
    INDEX idx_is_read (is_read),
    INDEX idx_created_at (created_at)
);

-- Tabelul pentru statistici și analytics
CREATE TABLE analytics (
    id VARCHAR(36) PRIMARY KEY DEFAULT (UUID()),
    event_type VARCHAR(100) NOT NULL,
    event_data JSON,
    user_id VARCHAR(36),
    request_id VARCHAR(36),
    offer_id VARCHAR(36),
    ip_address VARCHAR(45),
    user_agent TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
    FOREIGN KEY (request_id) REFERENCES renovation_requests(id) ON DELETE SET NULL,
    FOREIGN KEY (offer_id) REFERENCES offers(id) ON DELETE SET NULL,
    
    INDEX idx_event_type (event_type),
    INDEX idx_user_id (user_id),
    INDEX idx_created_at (created_at)
);

-- Tabelul pentru configurații sistem
CREATE TABLE system_settings (
    id VARCHAR(36) PRIMARY KEY DEFAULT (UUID()),
    setting_key VARCHAR(100) UNIQUE NOT NULL,
    setting_value TEXT,
    setting_type ENUM('string', 'number', 'boolean', 'json') DEFAULT 'string',
    description TEXT,
    is_public BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    INDEX idx_setting_key (setting_key),
    INDEX idx_is_public (is_public)
);

-- Inserare date inițiale pentru configurații
INSERT INTO system_settings (setting_key, setting_value, setting_type, description, is_public) VALUES
('site_name', 'Meserias', 'string', 'Numele site-ului', TRUE),
('site_description', 'Platformă pentru cereri și oferte de renovări', 'string', 'Descrierea site-ului', TRUE),
('default_currency', 'RON', 'string', 'Moneda implicită', TRUE),
('offer_expiry_days', '30', 'number', 'Numărul de zile până la expirarea ofertei', FALSE),
('max_attachments_per_request', '10', 'number', 'Numărul maxim de atașamente per cerere', FALSE),
('min_budget_amount', '1000', 'number', 'Suma minimă pentru buget', TRUE),
('max_budget_amount', '1000000', 'number', 'Suma maximă pentru buget', TRUE);

-- Trigger pentru actualizarea updated_at
DELIMITER $$
CREATE TRIGGER update_users_updated_at
    BEFORE UPDATE ON users
    FOR EACH ROW
BEGIN
    SET NEW.updated_at = CURRENT_TIMESTAMP;
END$$

CREATE TRIGGER update_renovation_requests_updated_at
    BEFORE UPDATE ON renovation_requests
    FOR EACH ROW
BEGIN
    SET NEW.updated_at = CURRENT_TIMESTAMP;
END$$

CREATE TRIGGER update_offers_updated_at
    BEFORE UPDATE ON offers
    FOR EACH ROW
BEGIN
    SET NEW.updated_at = CURRENT_TIMESTAMP;
END$$
DELIMITER ;

-- View pentru statistici rapide
CREATE VIEW request_stats AS
SELECT 
    COUNT(*) as total_requests,
    COUNT(CASE WHEN status = 'submitted' THEN 1 END) as pending_requests,
    COUNT(CASE WHEN status = 'active' THEN 1 END) as active_requests,
    COUNT(CASE WHEN status = 'completed' THEN 1 END) as completed_requests,
    AVG(budget_max - budget_min) as avg_budget_range,
    AVG(estimated_duration) as avg_estimated_duration
FROM renovation_requests;

-- View pentru statistici oferte
CREATE VIEW offer_stats AS
SELECT 
    COUNT(*) as total_offers,
    COUNT(CASE WHEN status = 'pending' THEN 1 END) as pending_offers,
    COUNT(CASE WHEN status = 'accepted' THEN 1 END) as accepted_offers,
    COUNT(CASE WHEN status = 'rejected' THEN 1 END) as rejected_offers,
    AVG(price_amount) as avg_offer_price,
    AVG(timeline_estimated_duration) as avg_offer_duration
FROM offers;
