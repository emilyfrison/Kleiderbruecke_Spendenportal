# Kleiderbruecke_Spendenportal

Dies ist eine Webanwendung zur Registrierung von Kleiderspenden für einen gemeinnützigen Verein.

## Funktionen

- Registrierung einer Kleiderspende
- Auswahl zwischen Übergabe an der Geschäftsstelle und Abholung
- Auswahl der Kleidungsart
- Auswahl eines Krisengebiets
- Prüfung der Postleitzahl bei Abholung
- Bestätigungsanzeige nach erfolgreicher Registrierung
- Responsive Design mit Bootstrap

## Technologien

- HTML
- CSS
- JavaScript
- Bootstrap 5

## Geschäftsstellen-PLZ

Die Geschäftsstelle besitzt beispielhaft die PLZ 12345.  
Abholungen sind nur möglich, wenn die ersten zwei Ziffern der Abhol-PLZ ebenfalls `12` sind.

Header
- Logo
- Titel
- Navigation

Content
- kurze Beschreibung
- Formular zur Registrierung

Footer
- rechtliche Hinweise
- Impressum-Hinweis
- Datenschutz-Hinweis

## Formularstruktur 

Spendenart:
- Übergabe an der Geschäftsstelle
- Abholung

Kleidungsart:
- Jacken
- Hosen
- Pullover
- Schuhe
- Kinderkleidung
- Sonstiges

Krisengebiet:
- Ukraine
- Gaza
- Sudan
- Syrien
- Haiti

Bei Abholung zusätzlich:
- Name
- Straße
- Hausnummer
- Postleitzahl
- Ort
# Kleiderspenden-Portal – Fallstudie IPWA01-01

Dieses Projekt ist im Rahmen der Fallstudie im Kurs **IPWA01-01 – Programmierung von Webanwendungsoberflächen** entstanden.

Die Webanwendung simuliert ein öffentlich zugängliches Portal für einen gemeinnützigen Verein, über das Kleiderspenden registriert werden können. Spendende können auswählen, ob sie die Kleidung direkt an der Geschäftsstelle abgeben oder eine Abholung durch ein Sammelfahrzeug wünschen.

## Ziel der Anwendung

Ziel ist es, den Registrierungsprozess für Kleiderspenden möglichst einfach und übersichtlich darzustellen. Zusätzlich können Spendende ein aktuelles Krisengebiet auswählen, in das ihre Spende bevorzugt weitergeleitet werden soll.

## Funktionen

- Registrierung einer Kleiderspende über ein Formular
- Auswahl zwischen:
  - Übergabe an der Geschäftsstelle
  - Abholung durch ein Sammelfahrzeug
- Auswahl der Kleidungsart
- Auswahl eines Krisengebiets
- Zusätzliche Adresseingabe bei Abholung
- Prüfung der Postleitzahl bei Abholung
- Bestätigungsansicht mit den eingegebenen Daten
- Responsives Layout für Desktop, Tablet und Smartphone

## Verwendete Technologien

- HTML5
- CSS3
- JavaScript
- Bootstrap 5

## Logik der Postleitzahlprüfung

Die Geschäftsstelle besitzt in diesem Beispiel die Postleitzahl `12345`.

Eine Abholung ist nur möglich, wenn die ersten beiden Ziffern der eingegebenen Abhol-Postleitzahl mit denen der Geschäftsstelle übereinstimmen.  
Beispiel:

- `12345` → gültig
- `12000` → gültig
- `13000` → ungültig

## Aufbau der Webseite

Die Webseite besteht aus:

- Header mit Logo, Titel und Navigation
- Inhaltsbereich mit kurzer Beschreibung und Registrierungsformular
- Bestätigungsbereich nach erfolgreicher Registrierung
- Footer mit rechtlichen Hinweisen

## Formularfelder

Bei jeder Registrierung werden folgende Angaben benötigt:

- Spendenart
- Kleidungsart
- Krisengebiet

Bei Auswahl der Abholung werden zusätzlich abgefragt:

- Name
- Straße
- Hausnummer
- Postleitzahl
- Ort

## Auswahlmöglichkeiten

### Kleidungsarten

- Jacken
- Hosen
- Pullover
- Schuhe
- Kinderkleidung
- Sonstiges

### Krisengebiete

- Ukraine
- Gaza
- Sudan
- Syrien
- Haiti

## Hinweis

Die Anwendung ist ein Prototyp im Rahmen einer Studienarbeit. Es findet keine echte Speicherung oder Weiterleitung der Daten statt.
