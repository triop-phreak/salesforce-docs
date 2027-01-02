---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d34e02147831e380d1d700a61325eeba9368c026fa3f5fb39e61d86c5898c00c
title: Google Drive
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/examples_googledrive.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/examples_googledrive.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ccea38112278e4383ae1689412e19d0c2ddc7a92bbe024c8b8e79c228d240fef
description: Connect Tableau to Google Drive and set up the data source.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Prep
---
[Zum Hauptinhalt springen](#main-content)

# Google Drive

In diesem Artikel wird beschrieben, wie Tableau mit Google Drive verbunden und die Datenquelle eingerichtet wird.

**Hinweis:** Google Drive unterstützt ab 2023.1 freigegebene Dateien.

## Voraussetzungen

Stellen Sie zunächst diese Verbindungsinformationen zusammen:

- E-Mail-Adresse und Kennwort für Google

## Herstellen der Verbindung und Einrichten der Datenquelle

1. Starten Sie Tableau und wählen Sie unter Verbinden die Option Google Drive aus. Eine umfassende Liste der Datenverbindungen wird angezeigt, wenn Sie unter Mit einem Server die Option Mehr auswählen. Führen Sie auf der Registerkarte, auf der Tableau in Ihrem Standardbrowser geöffnet wird, Folgendes aus:
    
    1. Melden Sie sich mit Ihrer E-Mail-Adresse oder Ihrer Telefonnummer bei Google Drive an und klicken Sie auf Weiter, um Ihr Kennwort einzugeben. Wenn mehrere Konten aufgelistet sind, wählen Sie das Konto aus, das die Google Drive-Daten enthält, auf die Sie zugreifen möchten, und geben Sie Ihr Passwort ein, sofern Sie noch nicht angemeldet sind.
    
    ![Anmeldebildschirm von Google Drive.](/tableau/current/de-de/public/desktop/de-de/Img/example_googlesheets_signin.png)
    
    3. Wählen Sie Erlauben aus, damit Tableau Desktop auf Ihre Google Drive-Daten zugreifen kann.
    4. Schließen Sie das Browserfenster, wenn Sie dazu aufgefordert werden.
    5. Wählen Sie eine Datei aus der Liste aus oder verwenden Sie das Textfeld, um per Name oder URL nach einer Datei zu suchen, und wählen Sie dann **Verbinden** aus. Sie können eine Datei auch unter den Registerkarten "Für mich freigegeben" oder "Freigegebene Drives" auswählen.
        
        ![Verbinden von Daten auf Google Drive mit Tableau.](/tableau/current/de-de/public/desktop/de-de/Img/connect_to_google_drive.png)
        
        **Hinweis**: Dieser Konnektor unterstützt möglicherweise nicht alle Dateitypen. Nicht unterstützte Dateitypen sind ausgegraut.
2. Gehen Sie auf der Datenquellenseite wie folgt vor:
    
    1. (Optional) Wählen Sie den Standard-Datenquellennamen oben auf der Seite aus und geben Sie dann einen eindeutigen Datenquellennamen für die Verwendung in Tableau ein. Eine gut durchdachte Benennungskonvention kann auch anderen Benutzern der Daten helfen, daraus abzuleiten, welche Datenquelle verbunden werden soll.
    2. Wenn die Google Drive-Datei eine Tabelle enthält, wählen Sie die Blattregisterkarte aus, um die Analyse zu starten.

## Informationen zu .ttde- und .hhyper-Dateien

Möglicherweise sehen Sie .ttde- oder .hhyper-Dateien, wenn Sie im Computerverzeichnis navigieren. Falls Sie eine Tableau-Datenquelle erstellen, die mit Ihren Daten verbunden wird, erstellt Tableau eine .ttde- oder .hyper-Datei. Diese Datei (die auch als „Schattenextrakt“ bezeichnet wird) soll helfen, dass Ihre Datenquelle schneller in Tableau Desktop geladen wird. Schattenextrakte enthalten wie Tableau-Standardextrakte zugrunde liegende Daten und andere Informationen, sie werden jedoch in einem anderen Format gespeichert und können daher nicht zur Wiederherstellung von Daten verwendet werden.

**Hinweis**: .tde-Dateien werden für Tableau-Versionen nach 2024.2 nicht mehr unterstützt. Alle Auszüge liegen jetzt im .hyper-Format vor.

## Beheben von Problemen in Google Drive

**Hinweis:** Die Funktion für eingebettete Kennwörter ist für Google Drive deaktiviert. Sie können stattdessen einen eingebetteten <username> verwenden.

### Datenbeschränkung in Google Drive

Google Drive unterstützt eine begrenzte Anzahl von Zellen (im Bereich von Millionen) für Tabellen, die in Google Tabellen erstellt oder konvertiert werden. Weitere Informationen finden Sie unter [Auf Google Drive speicherbare Dateien](https://support.google.com/drive/answer/37603) in der Google Drive-Hilfe.

### Verbindungen zu mehreren Konten

Wenn Sie die Webdokumenterstellung verwenden oder im Web veröffentlichen, können Sie nicht mehrere Google Drive-Konten verwenden, selbst bei der Nutzung verschiedener Verbindungen. Sie können mehrere Google Drive-Konto-Verbindungen in Desktop haben.

### Webdokumenterstellung mit Internet Explorer 11 und Edge

In Internet Explorer 11 und Edge können Sie nicht über eine nicht gesicherte Verbindung (http) auf einen Server zugreifen. Verwenden Sie eine gesicherte Verbindung (https) oder wechseln Sie zu einem anderen Browser.

## Siehe auch

- [Einrichten von Datenquellen](https://help.tableau.com/current/public/desktop/de-de/datasource_prepare.htm) – fügen Sie dieser Datenquelle weitere Daten hinzu oder bereiten Sie Ihre Daten vor der Analyse vor.
- [Erstellen von Diagrammen und Analysieren von Daten](https://help.tableau.com/current/public/desktop/de-de/design_and_analyze.htm) – Beginnen Sie mit Ihrer Datenanalyse.