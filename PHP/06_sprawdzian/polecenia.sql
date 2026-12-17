CREATE DATABASE todo_app;

CREATE TABLE zadania (
    id int AUTO_INCREMENT,
    nazwa text(100),
    data_dodania date,
    status enum('nowe','zrobione'),
    priorytet enum('1','2','3'),
    PRIMARY KEY (id)
);

INSERT INTO zadania (nazwa, data_dodania, status, priorytet) 
VALUES
('zrobić zadnie z matematyki',CURDATE(),'nowe','2'),
('nauczyć się na sprawdzian z PHP','2026-12-05','zrobione','1'),
('dokończyć projekt flagi','2026-11-04','nowe','1'),
(concat('wykonać',' ','projekt',' ','saper'),'2026-10-13','nowe','1'),
('zaktualizować kontenery w homelabie','2026-08-27','zrobione','1'),
('napisać ten sprawdzian','2026-12-11','nowe','3');


