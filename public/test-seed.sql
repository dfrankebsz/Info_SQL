PRAGMA foreign_keys = ON;
CREATE TABLE kunden (
  KundenID INTEGER PRIMARY KEY,
  Name TEXT NOT NULL,
  Stadt TEXT NOT NULL,
  Kundentyp TEXT NOT NULL,
  RegistriertAm TEXT NOT NULL
);
CREATE TABLE stationen (
  StationsID INTEGER PRIMARY KEY,
  Bezeichnung TEXT NOT NULL,
  Stadtteil TEXT NOT NULL,
  Kapazitaet INTEGER NOT NULL
);
CREATE TABLE fahrraeder (
  RadID INTEGER PRIMARY KEY,
  Modell TEXT NOT NULL,
  Typ TEXT NOT NULL,
  PreisProTag REAL NOT NULL,
  StationsID INTEGER NOT NULL,
  Status TEXT NOT NULL,
  FOREIGN KEY (StationsID) REFERENCES stationen(StationsID)
);
CREATE TABLE ausleihen (
  AusleihID INTEGER PRIMARY KEY,
  KundenID INTEGER NOT NULL,
  RadID INTEGER NOT NULL,
  Startdatum TEXT NOT NULL,
  Enddatum TEXT,
  Status TEXT NOT NULL,
  FOREIGN KEY (KundenID) REFERENCES kunden(KundenID),
  FOREIGN KEY (RadID) REFERENCES fahrraeder(RadID)
);
CREATE TABLE wartungen (
  WartungID INTEGER PRIMARY KEY,
  RadID INTEGER NOT NULL,
  Datum TEXT NOT NULL,
  Art TEXT NOT NULL,
  Kosten REAL NOT NULL,
  FOREIGN KEY (RadID) REFERENCES fahrraeder(RadID)
);

INSERT INTO kunden VALUES
(1,'Mia Scholz','Leipzig','Privat','2026-01-12'),
(2,'Jonas Krüger','Leipzig','Privat','2026-02-04'),
(3,'Nora Winter','Halle','Privat','2026-02-17'),
(4,'Ben Lorenz','Dresden','Privat','2026-03-02'),
(5,'Aylin Demir','Leipzig','Privat','2026-03-19'),
(6,'Felix Arnold','Chemnitz','Privat','2026-04-01'),
(7,'Lea Mertens','Leipzig','Privat','2026-04-14'),
(8,'Oskar Brandt','Halle','Privat','2026-05-03'),
(9,'Nova Office GmbH','Leipzig','Firma','2026-05-20'),
(10,'CampusWerk e.V.','Leipzig','Verein','2026-06-01'),
(11,'GreenCargo UG','Dresden','Firma','2026-06-12'),
(12,'KulturRad e.V.','Halle','Verein','2026-06-25'),
(13,'Sofia Meier','Berlin','Privat','2026-07-08'),
(14,'Tim Berger','Leipzig','Privat','2026-07-19'),
(15,'Mara Vogel','Erfurt','Privat','2026-08-02'),
(16,'UrbanDesk AG','Leipzig','Firma','2026-08-15'),
(17,'Noah Fuchs','Dresden','Privat','2026-09-04'),
(18,'Lina Seidel','Leipzig','Privat','2026-09-21'),
(19,'SportCampus e.V.','Leipzig','Verein','2026-10-05'),
(20,'Eva König','Jena','Privat','2026-10-18');

INSERT INTO stationen VALUES
(1,'Hauptbahnhof','Zentrum',30),
(2,'Augustusplatz','Zentrum',24),
(3,'Karl-Liebknecht-Straße','Südvorstadt',20),
(4,'Plagwitz Markt','Plagwitz',18),
(5,'Campus Jahnallee','Zentrum-West',22),
(6,'Connewitz Kreuz','Connewitz',16);

INSERT INTO fahrraeder VALUES
(1,'City One','Citybike',9.0,1,'verfügbar'),
(2,'City Plus','Citybike',10.0,1,'ausgeliehen'),
(3,'Urban E1','E-Bike',18.0,1,'verfügbar'),
(4,'Cargo Mini','Lastenrad',24.0,1,'Wartung'),
(5,'City One','Citybike',9.0,2,'verfügbar'),
(6,'Urban E2','E-Bike',20.0,2,'ausgeliehen'),
(7,'Tour Pro','Tourenrad',14.0,2,'verfügbar'),
(8,'Cargo Pro','Lastenrad',28.0,2,'verfügbar'),
(9,'City Plus','Citybike',10.0,3,'verfügbar'),
(10,'Urban E1','E-Bike',18.0,3,'Wartung'),
(11,'Tour Basic','Tourenrad',12.0,3,'verfügbar'),
(12,'City One','Citybike',9.0,3,'ausgeliehen'),
(13,'Cargo Mini','Lastenrad',24.0,4,'verfügbar'),
(14,'Urban E3','E-Bike',22.0,4,'verfügbar'),
(15,'City Plus','Citybike',10.0,4,'verfügbar'),
(16,'Tour Pro','Tourenrad',14.0,4,'Wartung'),
(17,'Urban E2','E-Bike',20.0,5,'verfügbar'),
(18,'City One','Citybike',9.0,5,'verfügbar'),
(19,'Tour Basic','Tourenrad',12.0,5,'ausgeliehen'),
(20,'Cargo Pro','Lastenrad',28.0,5,'verfügbar'),
(21,'Urban E1','E-Bike',18.0,6,'verfügbar'),
(22,'City Plus','Citybike',10.0,6,'verfügbar'),
(23,'Tour Pro','Tourenrad',14.0,6,'verfügbar'),
(24,'Urban E3','E-Bike',22.0,6,'ausgeliehen');

INSERT INTO ausleihen VALUES
(1,1,2,'2026-10-02','2026-10-04','abgeschlossen'),
(2,2,3,'2026-10-05','2026-10-05','abgeschlossen'),
(3,3,7,'2026-10-07','2026-10-09','abgeschlossen'),
(4,4,13,'2026-10-10','2026-10-11','abgeschlossen'),
(5,5,6,'2026-10-12',NULL,'aktiv'),
(6,6,10,'2026-10-14','2026-10-14','storniert'),
(7,7,12,'2026-10-16',NULL,'aktiv'),
(8,8,14,'2026-10-18','2026-10-20','abgeschlossen'),
(9,9,8,'2026-10-20','2026-10-21','abgeschlossen'),
(10,10,17,'2026-10-22','2026-10-24','abgeschlossen'),
(11,11,20,'2026-10-25','2026-10-26','abgeschlossen'),
(12,12,21,'2026-10-27','2026-10-28','abgeschlossen'),
(13,13,1,'2026-11-01','2026-11-02','abgeschlossen'),
(14,14,19,'2026-11-03',NULL,'aktiv'),
(15,15,23,'2026-11-04','2026-11-06','abgeschlossen'),
(16,16,24,'2026-11-06',NULL,'aktiv'),
(17,17,5,'2026-11-07','2026-11-08','abgeschlossen'),
(18,18,11,'2026-11-09','2026-11-10','abgeschlossen'),
(19,19,4,'2026-11-10','2026-11-10','storniert'),
(20,20,9,'2026-11-11','2026-11-12','abgeschlossen'),
(21,1,18,'2026-11-12','2026-11-13','abgeschlossen'),
(22,2,22,'2026-11-13','2026-11-14','abgeschlossen'),
(23,5,3,'2026-11-14','2026-11-15','abgeschlossen'),
(24,7,17,'2026-11-15','2026-11-16','abgeschlossen'),
(25,9,20,'2026-11-16','2026-11-18','abgeschlossen'),
(26,10,8,'2026-11-17','2026-11-19','abgeschlossen'),
(27,14,6,'2026-11-18',NULL,'aktiv'),
(28,16,24,'2026-11-19',NULL,'aktiv'),
(29,18,12,'2026-11-19',NULL,'aktiv'),
(30,19,14,'2026-11-19','2026-11-19','storniert'),
(31,3,21,'2026-11-20',NULL,'aktiv'),
(32,8,2,'2026-11-20',NULL,'aktiv');

INSERT INTO wartungen VALUES
(1,1,'2026-01-15','Inspektion',35.0),
(2,3,'2026-02-02','Bremsen',62.0),
(3,4,'2026-02-18','Antrieb',95.0),
(4,6,'2026-03-10','Akkuprüfung',48.0),
(5,7,'2026-03-25','Inspektion',32.0),
(6,10,'2026-04-08','Bremsen',68.0),
(7,11,'2026-04-21','Reifen',29.0),
(8,13,'2026-05-12','Antrieb',88.0),
(9,14,'2026-06-03','Akkuprüfung',52.0),
(10,16,'2026-06-27','Bremsen',71.0),
(11,17,'2026-07-15','Inspektion',36.0),
(12,19,'2026-08-05','Reifen',31.0),
(13,20,'2026-08-29','Rahmen',84.0),
(14,21,'2026-09-14','Akkuprüfung',55.0),
(15,22,'2026-09-30','Inspektion',34.0),
(16,4,'2026-10-16','Bremsen',74.0),
(17,10,'2026-11-05','Antrieb',92.0),
(18,16,'2026-11-12','Reifen',33.0);
