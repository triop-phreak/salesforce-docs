---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0626e4ed1d41d508684656f9e90df74d576e5bc02f8950287b0cfebe215ac45b
title: Erstellen und Bearbeiten privater Inhalte im persönlichen Bereich
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/personal_space.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/personal_space.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b725d260a231d204214450b733383e432837e022c5a7c1432e4f84c02eb760e4
description: Save content to a Personal Space on Tableau Cloud or Tableau Server to keep the content private.
---
[Zum Hauptinhalt springen](#main-content)

# Erstellen und Bearbeiten privater Inhalte im persönlichen Bereich

Der persönliche Bereich ist ein privater Ort, an dem alle Explorers und Creators beim Arbeiten in einer Tableau-Site Inhalte speichern können.Inhalte, die im persönlichen Bereich gespeichert sind, können nicht für andere Benutzer freigegeben werden. Sie können aber in ein Projekt verschoben werden, wenn Sie damit einverstanden sind, dass andere diese Inhalte sehen.Im persönlichen Bereich können Sie eine neue Arbeitsmappe erstellen oder eine Arbeitsmappe als separate Kopie im persönlichen Bereich speichern.Sie können auch vorhandene Inhalte, die Ihnen gehören, zur Bearbeitung in den persönlichen Bereich verschieben und später wieder in ein Projekt zurückverschieben.Explorers können Arbeitsmappen im persönlichen Bereich herunterladen, einschließlich aller in der Arbeitsmappe enthaltenen Daten.Datenquellen und Schemas können nicht in Ihrem persönlichen Bereich gespeichert werden.

## Datenschutz im persönlichen Bereich

Inhalte, die in Ihrem persönlichen Bereich gespeichert sind, sind nur für Sie und Site-Administratoren sichtbar.Site-Administratoren können nicht direkt auf den persönlichen Bereich eines Benutzers zugreifen oder Inhalte im persönlichen Bereich eines anderen Benutzers bearbeiten, aber sie können Arbeitsmappen des persönlichen Bereichs anzeigen und verwalten.Im persönlichen Bereich befindliche Arbeitsmappen werden in den Suchergebnissen von Administratoren und als Arbeitsmappenspeicherort auf der Seite "Erkunden" angezeigt.Außerdem ist das Berechtigungsmenü nicht verfügbar, wenn sich eine Arbeitsmappe im persönlichen Bereich befindet, da die Arbeitsmappe privat ist.

### Tableau Catalog und persönlicher Bereich

Ab 2019.3 ist Tableau Catalog mit Datenmanagement in Tableau Server und Tableau Cloud verfügbar.Weitere Informationen finden Sie unter "Über Tableau Catalog" in der Tableau Server- oder Tableau Cloud-Hilfe.

Wenn Tableau Catalog in Ihrer Arbeitsumgebung aktiviert ist, werden die Informationen zu Arbeitsmappen, die Sie in Ihrem persönlichen Bereich speichern, von Catalog indiziert.Diese Arbeitsmappen sind in der Verzweigungszählung enthalten, jedoch können nur Sie die Arbeitsmappen sehen.Außerdem wird Benutzern, die das Verzweigungstool durchsuchen, anstelle von Informationen zu Arbeitsmappen aus Ihrem persönlichen Bereich die Meldung "Berechtigungen erforderlich" angezeigt.

### Tools für die Zusammenarbeit

Wenn sich eine Arbeitsmappe im persönlichen Bereich befindet, sind einige Funktionen deaktiviert, wie zum Beispiel Teilen, Metriken, Kommentare, Warnungen und Subscriptions.Für Sie vorhandene Warnungen und Subscriptions werden weiterhin ausgeführt, aber Warnungen und Subscriptions für andere Benutzer schlagen dann fehl, da der Inhalt jetzt privat ist.Metriken können im persönlichen Bereich nicht erstellt werden, funktionieren aber weiterhin, wenn eine verbundene Arbeitsmappe dorthin verschoben wird.(Das alte Metrikfeature wurde im Februar 2024 für Tableau Cloud und in Tableau Server in der Version 2024.2 eingestellt. Weitere Informationen finden Sie unter [Erstellen von Metriken und Fehlerbehebung bei Metriken (veraltet)](https://help.tableau.com/current/online/de-de/metrics_create.htm).)

Wird die Arbeitsmappe verschoben oder an einen anderen Speicherort gespeichert, werden diese Einschränkungen aufgehoben.Wenn eine Arbeitsmappe beispielsweise Kommentare enthält und in den persönlichen Bereich verschoben wird, werden vorhandene Kommentare ausgeblendet.Wird die Arbeitsmappe an einen anderen Speicherort verschoben, werden Kommentare wiederhergestellt.

### Extraktaktualisierungen im persönlichen Bereich

Um den Ressourcenverbrauch zu begrenzen, werden vorhandene Extraktaktualisierungen weiterhin ausgeführt, wenn sie geplant wurden, aber neue Extraktaktualisierungen können nicht geplant werden, während sich eine Arbeitsmappe im persönlichen Bereich befindet.

## Auffinden von Inhalten im persönlichen Bereich

Sie können über das linke Navigationsmenü auf den persönlichen Bereich zugreifen, um alle seine Inhalte anzuzeigen oder eine neue Arbeitsmappe zu erstellen. Sie können auch Inhalte im persönlichen Bereich speichern, wenn Sie eine Arbeitsmappe an einer beliebigen Stelle der Site erstellen oder bearbeiten.

![Registerkarte "Persönlicher Bereich" in Tableau Cloud.](/tableau/current/de-de/server-linux/de-de/Img/ps-navigation.png)

![Pfad zum Veröffentlichen einer Arbeitsmappe in Ihrem persönlichen Bereich.](/tableau/current/de-de/server-linux/de-de/Img/ps-save.png)

Sie können Arbeitsmappen im persönlichen Bereich auch über die Seite "Untersuchen" aufrufen, indem Sie "Alle Arbeitsmappen" auswählen und nach Inhalten des persönlichen Bereichs filtern.

![Dropdown-Liste in der Registerkarte "Untersuchen" von Tableau Cloud mit einer Liste von Arbeitsmappen und Projekten.](/tableau/current/de-de/server-linux/de-de/Img/ps-explore.png)

## Veröffentlichen einer Arbeitsmappe im persönlichen Bereich

Der persönliche Bereich funktioniert ähnlich wie ein privates Projekt, in dem Sie eine neue oder vorhandene Arbeitsmappe von Tableau Cloud, Tableau Server oder Tableau Desktop veröffentlichen.  

Wenn der persönliche Bereich aktiviert ist, werden Entwürfe automatisch im persönlichen Bereich gespeichert, unabhängig davon, in welchem Projekt die neue Arbeitsmappe erstellt wird.

Wenn der persönliche Bereich _nicht_ aktiviert ist, werden Entwürfe neuer Arbeitsmappen im Projekt gespeichert.Wenn jedoch eine neue Arbeitsmappe im übergeordneten Projekt erstellt wird, wird der Entwurf nirgendwo gespeichert.

### Veröffentlichen einer Arbeitsmappe im persönlichen Bereich in Tableau Server oder Tableau Cloud

1. Wählen Sie bei geöffneter Arbeitsmappe Datei > Veröffentlichen als aus.
2. Wählen Sie unter "Speicherort" die Option Persönlicher Bereich aus.
    
    ![Pfad zum Veröffentlichen einer Arbeitsmappe in Ihrem persönlichen Bereich.](/tableau/current/de-de/server-linux/de-de/Img/ps-save.png)

**Hinweis:** Explorers können Arbeitsmappen nur im persönlichen Bereich speichern. Ihnen wird möglicherweise kein Dialogfeld zur Auswahl des Speicherortes angezeigt.

### Veröffentlichen einer Arbeitsmappe im persönlichen Bereich über Tableau Desktop

Ab 2023.1 können Sie eine Arbeitsmappe von Tableau Desktop aus im persönlichen Bereich veröffentlichen.

1. Wählen Sie, während die Arbeitsmappe, die Sie veröffentlichen möchten, in Tableau Desktop geöffnet ist, Server > Arbeitsmappe veröffentlichen.
2. Wählen Sie unter "Projekt" die Option Persönlicher Bereich aus.
3. Wählen Sie unter "Datenquellen" die Option Bearbeiten aus.
4. Wählen Sie im Popup-Fenster "Datenquellen verwalten" unter "Veröffentlichungstyp" für alle Datenquellen die Option In Arbeitsmappe eingebettet aus.Sie müssen beim Veröffentlichen über Tableau Desktop Datenquellen einbetten, da es nicht möglich ist, Datenquellen im persönlichen Bereich separat zu veröffentlichen.
5. Füllen Sie die restlichen Veröffentlichungsoptionen wie gewohnt aus.Weitere Informationen finden Sie in [Umfassende Anleitung zum Veröffentlichen einer Arbeitsmappe](https://help.tableau.com/current/pro/desktop/de-de/publish_workbooks_howto.htm).

## Verschieben von Arbeitsmappen in den persönlichen Bereich

Sie können eine vorhandene Arbeitsmappe in den persönlichen Bereich verschieben, wenn Sie der Eigentümer der Arbeitsmappe sind und in Ihrem persönlichen Bereich genügend Speicherplatz frei ist.Die Speichergrenzen für den persönlichen Speicherplatz werden von Administratoren festgelegt.

So verschieben Sie eine Arbeitsmappe in den persönlichen Bereich:

- Wählen Sie eine Arbeitsmappe aus und klicken Sie dann auf das Dropdown-Menü Aktionen.
- Wählen Sie Verschieben aus.
- Wählen Sie unter "Speicherort" die Option Persönlicher Bereich aus.

**Hinweis:** Explorers können Arbeitsmappen nur im persönlichen Bereich speichern. Die Aktion zum Verschieben oder das Dialogfeld zur Auswahl des Speicherortes werden ihnen möglicherweise nicht angezeigt.

Weitere Informationen finden Sie unter [Ausführen von Aktionen](https://help.tableau.com/current/pro/desktop/de-de/qs_content_page.htm#perform-actions) im Hilfethema "Verwalten von Webinhalten".

Wenn Sie eine vorhandene Arbeitsmappe oder Datenquelle in den persönlichen Bereich verschieben, werden Tools wie Freigabe, Warnungen und Subscriptions ausgeblendet.Vorhandene Extraktaktualisierungen werden weiterhin ausgeführt, wenn sie geplant wurden, aber Benutzer können keine neuen Extraktaktualisierungen in ihrem persönlichen Bereich planen.

Vorhandene Subscriptions und Warnungen werden ebenfalls fortgesetzt, können jedoch im persönlichen Bereich nicht bearbeitet werden und schlagen fehl, wenn andere Benutzer Empfänger sind.Vorhandene verbundene Metriken werden weiterhin aktualisiert, aber die verbundene Ansicht wird anderen Benutzer nicht angezeigt werden.

## Verschieben von Arbeitsmappen aus dem persönlichen Bereich

Wenn Sie eine Arbeitsmappe aus dem persönlichen Bereich verschieben, werden Tools für die Zusammenarbeit wie Teilen, Warnungen und Subscriptions wieder eingeblendet, und vorhandene Kommentare werden wieder angezeigt.