---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 48f07a985a74e508402c25acb3874b75c81d70f03f2807fa3094eaebb24afb53
title: Erstellen von und Interagieren mit Schemata im Internet
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/web_author_flows.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/web_author_flows.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0da0dfb78ce3bcc5eee752276154bbefeca14f92aa3aa125e232961e60b4be9d
description: Create and interact with flows on the web in Tableau Cloud.
---
[Zum Hauptinhalt springen](#main-content)

# Erstellen von und Interagieren mit Schemata im Internet

Ab Version 2020.4 können Sie in Tableau Server Schemata erstellen und damit interagieren, um Ihre Daten bereinigen und vorzubereiten. Verbinden Sie sich mit Ihren Daten, erstellen Sie ein neues Schema, oder bearbeiten Sie ein vorhandenes Schema, und Ihre Arbeit wird automatisch alle paar Sekunden gespeichert. Erstellen Sie Entwurfsschemata, die nur für Sie verfügbar sind, oder veröffentlichen Sie Ihr Schema, um es anderen zur Verfügung zu stellen. Führen Sie Ihre einzelnen Schemata direkt über das Web oder mithilfe von Tableau Prep Conductor automatisch nach einem Zeitplan aus, wenn Datenmanagement lizenziert ist. Weitere Informationen finden Sie unter [Tableau Prep im Web](https://help.tableau.com/current/server-linux/de-de/prep_web_auth.htm).

Weitere Informationen zur Konfiguration beim Erstellen von Tableau Prep-Schemata auf Tableau Server finden Sie unter [Tableau Prep Flow Authoring](https://help.tableau.com/current/server-linux/de-de/server_process_prep_flow_authoring.htm).

Führen Sie die in diesem Artikel beschriebenen Aufgaben aus, um die Webdokumenterstellung für Schemata und andere Schemafeatures im Web zu aktivieren.

## Aktivieren oder Deaktivieren der Webdokumenterstellung für Schemata für eine Site

Diese Option ist standardmäßig aktiviert und steuert, ob Benutzer Schemata in Tableau Server oder Tableau Cloud erstellen und bearbeiten können.

1. Melden Sie sich in einem Webbrowser bei dem Server als Administrator an, navigieren Sie zu der Site und klicken Sie auf Einstellungen.
2. Aktivieren oder deaktivieren Sie im Abschnitt **Webdokumenterstellung** das Kontrollkästchen Schemata. Aktivieren Sie die Funktion und ermöglichen Sie Ihren Benutzern das Bearbeiten von Schemata in ihrem Browser, um die Funktion ein- oder auszuschalten.
    
    ![Die Web-Authoring-Einstellungen, und das Feld für „Schemata. Benutzern das Bearbeiten von Schemata in ihrem Browser erlauben“ ist angekreuzt und hervorgehoben.](/tableau/current/de-de/server-linux/de-de/Img/prep_pwa_admin.png)
3. Wenn die Änderung direkt übernommen werden soll, starten Sie den Server neu. Andernfalls wird die Änderung nach Ablauf des Sitzungscache des Servers oder bei erneuter Anmeldung nach einer Abmeldung wirksam.

## Aktivieren von verknüpften Aufgaben

_Wird in Tableau Cloud und Tableau Server der Version 2021.3 und höher unterstützt._

Mithilfe der Option Verknüpfte Aufgaben können Sie bis zu 20 Schemata so planen, dass sie nacheinander ausgeführt werden. Verknüpfte Aufgaben können nur nach Zeitplänen ausgeführt werden, wenn die Option Verknüpfte Aufgaben ausgewählt ist. Weitere Informationen zum Einrichten von verknüpften Tasks finden Sie unter "Planen von verknüpften Tasks".

Ab Version 2022.1 ist Verknüpfte Aufgaben standardmäßig in den Servereinstellungen und für alle neu erstellten Schemazeitpläne aktiviert. In früheren Versionen müssen Administratoren die Option zuerst aktivieren.

Wenn Sie mehrere Sites haben, können Sie Verknüpfte Aufgaben für einzelne Sites deaktivieren, indem Sie die unten beschriebenen Kontrollkästchen deaktivieren.

Wenn die Einstellung deaktiviert wird, nachdem verknüpfte Aufgaben geplant wurden, werden alle ausgeführten Aufgaben abgeschlossen, und die geplanten verknüpften Aufgaben werden ausgeblendet und auf der Registerkarte Geplante Aufgaben nicht mehr angezeigt.

**Aktivieren von verknüpften Aufgaben** (Version 2021.4 und früher)

1. Melden Sie sich in einem Webbrowser als Administrator an und navigieren Sie zur Site, wofür Verknüpfte Aufgaben für Schemata aktiviert werden soll. Klicken Sie auf dieser Site auf Einstellungen.
2. Wählen Sie im Abschnitt **Verknüpfte Aufgaben** die Option Benutzer verknüpfte Aufgaben planen lassen aus, damit Administratoren Zeitpläne zur Ausführung verknüpfter Aufgaben konfigurieren können.
3. Aktivieren Sie das Kontrollkästchen Benutzer verknüpfte Aufgaben manuell über "Jetzt ausführen" ausführen lassen, um Benutzern die Möglichkeit zu geben, verknüpfte Schemaaufgaben über Jetzt ausführen auszuführen.
    
    ![Die Site-Einstellung mit zwei Kontrollkästchen zum Aktivieren der Planung oder manuellen Ausführung verknüpfter Aufgaben.](/tableau/current/de-de/server-linux/de-de/Img/prep_linked_tasks_settings.png)

## Aktivieren von Schemaparametern

Ermöglicht Benutzern die Planung und Ausführung von Schemata, die Parameter enthalten. Mithilfe von Parametern können Benutzer ihre Schemata skalieren, indem sie sie einmal erstellen und dann die Parameterwerte ändern, um sie an unterschiedliche Datenszenarien anzupassen.  

Parameter können in einem Eingabeschritt für Dateiname und -pfad, Tabellenname oder bei Verwendung benutzerdefinierter SQL-Abfragen, in einem Ausgabeschritt für Dateiname und -pfad und Tabellenname sowie in jedem Schritttyp für Filter oder berechnete Werte eingegeben werden.

Ab Tableau Prep Builder und Tableau Cloud 2023.2 können Sie Schemaausgabenamen Systemparameter hinzufügen, damit automatisch das Startdatum und die Startzeit der Schemaausführung eingefügt wird.

Schemaparametereinstellungen können auf der Serverebene angewendet werden, um alle Sites in Tableau Server einzubeziehen. Die Einstellungen können auf Site-Ebene deaktiviert werden, um nur bestimmte Sites einzubeziehen.

Für weitere Informationen zum Arbeiten mit Parametern in Schemata, siehe [Erstellen und Verwenden von Parametern in Schemata](https://help.tableau.com/current/prep/de-de/prep_parameters.htm) in der Tableau Prep-Hilfe.

1. Melden Sie sich in einem Webbrowser als Administrator an und navigieren Sie zur Site, wofür Schemaparameter aktiviert werden sollen. Klicken Sie auf dieser Site auf Einstellungen.
2. Wählen Sie im Abschnitt **Schemaparameter** die Option Benutzer Schemata mit Parametern ausführen und planen lassen aus, um die Funktionalität zu aktivieren.
3. (Version 2023.2 und höher) Wählen Sie Erlauben, dass vom System generierte Parameter wie Zeitstempel auf Ausgabenamen angewendet werden aus, um Benutzern das Hinzufügen eines Zeitstempels (Datums oder Uhrzeit) zum Schemaausgabenamen bei Ausgaben vom Typ Datei oder veröffentlichte Datenquelle zur Laufzeit zu ermöglichen.
4. Wählen Sie Parameter zulassen, die eine beliebige Eingabe akzeptieren können aus, damit jeder, der das Schema ausführt, jeden Parameterwert zur Laufzeit in das Schema eingeben kann.
    
    > [!IMPORTANT]
    > 
    > **Wichtig**: Wenn diese Option aktiviert ist, kann jeder Schemabenutzer einen beliebigen Wert in einen Parameter eingeben, wodurch möglicherweise Daten offengelegt werden, auf die der Benutzer keinen Zugriff haben sollte.
    
    Wenn diese Option nicht aktiviert ist, können die Benutzer nur aus einer vordefinierten Liste von Parameterwerten auswählen und alle Schemata, die Parameter enthalten, die einen beliebigen Wert akzeptieren, können nicht ausgeführt oder zur Ausführung geplant werden.
    
    ![Das Dialogfeld „Schemaparameter“. Alle Kontrollkästchen sind aktiviert: Lassen Sie Benutzer Schemata ausführen und planen, die Parameter verwenden, lassen Sie die Anwendung systemgenerierter Parameter wie Zeitstempel auf Ausgabenamen zu und lassen Sie Parameter zu, die beliebige Eingaben akzeptieren. ](/tableau/current/de-de/server-linux/de-de/Img/prep_parameters_settings.png)

## Aktivieren von Tableau Prep Conductor

Wenn Datenmanagement lizenziert ist, aktivieren Sie diese Option, damit Benutzer Schemata in Tableau Server und Tableau Cloud planen und verfolgen können. Informationen zu den zusätzlichen Konfigurationsanforderungen für Tableau Prep Conductor finden Sie unter [Tableau Prep Conductor](https://help.tableau.com/current/server/de-de/server_process_prep_conductor.htm).

1. Melden Sie sich in einem Webbrowser als Administrator an, und navigieren Sie zur Site, wofür Tableau Prep Conductor aktiviert werden soll. Klicken Sie auf dieser Site auf Einstellungen.
2. Wählen Sie im Abschnitt **Tableau Prep Conductor** die Option Benutzer Schemata planen und überwachen lassen aus, um die Funktionalität zu aktivieren.
    
    ![In den Tableau Prep Conductor-Einstellungen ist das Kontrollkästchen „Benutzern das Planen und Überwachen von Schemata erlauben“ aktiviert.](/tableau/current/de-de/server-linux/de-de/Img/prep_pwa_admin3.png)

## Aktivieren von "Jetzt ausführen"

Steuern Sie mit der Option Jetzt ausführen, ob Benutzer oder nur Administratoren Schemata manuell ausführen können. In Datenmanagement müssen Schemata nicht manuell ausgeführt werden.

1. Melden Sie sich in einem Webbrowser als Administrator an, und navigieren Sie zur Site, wofür „Jetzt ausführen“ für Schemata aktiviert werden soll. Klicken Sie auf dieser Site auf Einstellungen.
2. Wählen Sie im Abschnitt **Jetzt ausführen** die Option Benutzer Aufträge mit "Jetzt ausführen" manuell ausführen lassen aus, um die Funktionalität zu aktivieren.
    
    ![Unter den „Jetzt ausführen“-Einstellungen ist das Kontrollkästchen „Benutzern erlauben, Aufträge manuell mit „Jetzt ausführen“ auszuführen“ aktiviert.](/tableau/current/de-de/server-linux/de-de/Img/prep_pwa_admin2.png)
    
    Deaktivieren Sie das Kontrollkästchen, wenn nur Serveradministratoren in der Lage sein sollen, Schemata manuell auszuführen.

## Schemaabonnements

Legen Sie fest, ob Benutzer Schemabenachrichtigungen über geplante Aufgaben für erfolgreiche Schemaausführungen erhalten können. In Datenmanagement müssen Benachrichtigungen aktiviert werden.

1. Melden Sie sich in einem Webbrowser als Administrator an und navigieren Sie zur Site, wofür Schemaabonnements aktiviert werden sollen. Klicken Sie auf dieser Site auf Einstellungen.
2. Wählen Sie im Abschnitt **Schemaabonnements** die Option Benutzer E-Mails mit Schemaausgabedaten senden oder empfangen lassen aus, um diese Funktion zu aktivieren. ![Die Site-Einstellung „Schema-Abonnements“ zeigt an, dass das Kontrollkästchen zum Senden und Empfangen von E-Mail-Benachrichtigungen aktiviert ist.](/tableau/current/de-de/server-linux/de-de/Img/prep_conductor_subscribe_site.png)
    
    **Hinweis**: Die Option, entweder eine .csv- oder eine .xlsx-Datei an die E-Mail anzuhängen, ist nur für lokale Umgebungen verfügbar.

## Aktivieren von Tableau Prep-Erweiterungen

_In Tableau Server und Tableau Cloud ab Version 2021.2.0 unterstützt_

Steuern Sie über diese Option, ob Benutzer eine Verbindung mit Einstein Discovery herstellen können, um Prognosemodelle für Daten in ihrem Schema auszuführen.

Sie können Einstein Discovery-basierte Modelle verwenden, um beim Erstellen von Schemata im Web Prognosen in großem Umfang für die Daten in Ihrem Schema zu erstellen. Mithilfe von Prognosen können Sie fundiertere Entscheidungen treffen und Maßnahmen ergreifen, um Ihre Geschäftsergebnisse zu verbessern.

Sie müssen zusätzliche Einstellungen konfigurieren, um Prognosen in unseren Flow aufzunehmen. Weitere Informationen finden Sie unter [Hinzufügen von Einstein Discovery-Vorhersagen zu Ihrem Schema](https://help.tableau.com/current/prep/de-de/prep_predictions.htm) und [Konfigurieren der Einstein Discovery-Integration](https://help.tableau.com/current/server/de-de/config_einstein_extensions.htm#einstein-discovery-tableau-prep-extensions).

1. Melden Sie sich in einem Webbrowser als Administrator an, und navigieren Sie zur Site, wofür Tableau Prep-Erweiterungen aktiviert werden sollen. Klicken Sie auf dieser Site auf Einstellungen > Erweiterungen.
2. Wählen Sie im Abschnitt **Tableau Prep-Erweiterungen** die Option Benutzern die Verbindung mit Einstein Discovery erlauben aus, um die Funktionalität zu aktivieren.
    
    ![Ein Textfeld, das Tableau Prep Extensions beschreibt. Das Kontrollkästchen „Benutzer mit Einstein Discovery verbinden lassen“ ist aktiviert.](/tableau/current/de-de/server-linux/de-de/Img/prep_pwa_admin_einstein_discovery.png)

## Aus- oder Einschalten der automatischen Speicherung

Dieses Feature ist standardmäßig aktiviert und speichert automatisch alle paar Sekunden die Schemaarbeit eines Benutzers.

Administratoren können die automatische Speicherung auf einer Site mithilfe der Tableau Server REST API-Methode "Update Site" (Site aktualisieren) und der Einstellung `flowAutoSaveEnabled` deaktivieren. Dieser Vorgang wird jedoch nicht empfohlen. Weitere Informationen finden Sie unter [Tableau Server-REST API-Site-Methoden: Site aktualisieren](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_sites.htm#update_site). Weitere Informationen zum automatischen Speichern im Web finden Sie unter [Aus- oder Einschalten der automatischen Speicherung](#autosave).

Weitere Informationen über das Konfigurieren von Site-Einstellungen finden Sie in der Tableau Server-Hilfe unter [Referenz für Site-Einstellungen](https://help.tableau.com/current/server/de-de/sites_add.htm).

## Andere Artikel in diesem Abschnitt