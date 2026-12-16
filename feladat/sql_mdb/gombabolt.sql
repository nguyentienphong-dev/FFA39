-- MariaDB / XAMPP: futtasd le a teljes állományt.
-- Új adatbázisban pontosan 10 gomba jön létre.
-- Ismételt futtatás nem törli a már meglévő rekordokat.
SET NAMES utf8mb4;

CREATE DATABASE IF NOT EXISTS gombabolt
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_hungarian_ci;

USE gombabolt;

CREATE TABLE IF NOT EXISTS gombak (
    id INT NOT NULL AUTO_INCREMENT,
    nev VARCHAR(100) NOT NULL,
    ar INT NOT NULL,
    leiras VARCHAR(500) NOT NULL,
    PRIMARY KEY (id),
    CONSTRAINT chk_gombak_ar CHECK (ar > 0)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_hungarian_ci;

INSERT INTO gombak (id, nev, ar, leiras) VALUES
    (1, 'Fehér csiperke', 1490, 'Fehér, kerek kalapú termesztett gomba.'),
    (2, 'Barna csiperke', 1790, 'Barna kalapú termesztett csiperke.'),
    (3, 'Laskagomba', 2290, 'Szürkés kalapú, fürtökben csomagolt gomba.'),
    (4, 'Shiitake', 3990, 'Barna kalapú, jellegzetes megjelenésű termék.'),
    (5, 'Ördögszekér-laskagomba', 3590, 'Vastag, világos tönkű termesztett gomba.'),
    (6, 'Enoki', 3290, 'Hosszú, vékony tönkű, apró kalapú termék.'),
    (7, 'Fehér shimeji', 3490, 'Fehér, kis kalapú, fürtös gomba.'),
    (8, 'Barna shimeji', 3490, 'Barna, kis kalapú, fürtös gomba.'),
    (9, 'Maitake', 4990, 'Szürkésbarna, réteges kalapokból álló gomba.'),
    (10, 'Portobello', 2690, 'Nagy, sötétbarna kalapú termék.')
ON DUPLICATE KEY UPDATE id = VALUES(id);

SELECT * FROM gombak ORDER BY id;
