---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 68703cc92b2f7b37008b3fc7bfa99046d2471d5ea135a601f0d63b90483e57b3
title: Konfigurieren von Verbindungen mit Analyse-Erweiterungen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/config_r_tabpy.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/config_r_tabpy.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b81483765b3eca5e1d7fc3e71a89cfbdccdfa7f6940010146916a20004942e9a
description: Configure analytics extension connections for R, Python, and Einstein Discovery in Tableau Cloud.
---
[Zum Hauptinhalt springen](#main-content)

# Konfigurieren von Verbindungen mit Analyse-Erweiterungen

Tableau unterstützt eine Reihe von Funktionen, die Ihre Benutzer zum Weitergeben von Ausdrücken an Analyse-Erweiterungen zur Integration in R, Python und Einstein Discovery verwenden können.

**Hinweis**: Sie können R- und Python-Skripte verwenden, um komplexe Bereinigungsvorgänge in Ihren Tableau Prep-Schemata durchzuführen, aber bei der Konfiguration und den Funktionen, die unterstützt werden, kann es zu Unterschieden kommen. Weitere Informationen finden Sie unter [Verwenden von R- und Python-Skripten in Ihrem Schema](https://help.tableau.com/current/prep/de-de/prep_scripts.htm) in der Tableau Prep-Hilfe.

In diesem Thema wird beschrieben, wie Sites auf Tableau Server mit Analyse-Erweiterungen konfiguriert werden.

Da Tableau Server einen Authentifizierungsmechanismus anbietet, ist es unter Umständen sicherer, Benutzern eine Analyse-Erweiterungsfunktion über Tableau Server bereitzustellen als über Tableau Desktop.

Weitere Informationen über Benutzerszenarien und das Konfigurieren von Tableau Desktop oder Tableau Cloud finden Sie unter [Übergeben von Ausdrücken an Analyse-Erweiterungen](https://help.tableau.com/current/pro/desktop/de-de/r_connection_manage.htm) in der _Hilfe zu Tableau Desktop und zur Webdokumenterstellung_.

Die Konfigurationsschritte in diesem Artikel gelten speziell für Arbeitsmappen. Informationen dazu, wie Sie R- und Python-Skripte verwenden können, um Vorhersagemodellierungsdaten in Ihr Schema zu integrieren, finden Sie unter [Verwenden von R- und Python-Skripten im Schema](https://help.tableau.com/current/prep/de-de/prep_scripts.htm) in der _Tableau Prep-Hilfe_.

## Server-SSL

Um SSL für Analyse-Erweiterungen zu konfigurieren, müssen Sie ein gültiges Zertifikat auf dem Computer installieren, auf dem Tableau Server ausgeführt wird. Das Zertifikat muss von dem Computer, auf dem Tableau Server ausgeführt wird, als vertrauenswürdig eingestuft werden. Das Feld "Betreff" des Zertifikats oder einer der SAN-Einträge müssen genau mit dem URI der Dienstkonfiguration für Analyse-Erweiterungen übereinstimmen.

## Aktivieren von Analyse-Erweiterungen

Bevor Sie Erweiterungen konfigurieren, müssen Sie serverübergreifend die Analyse-Erweiterungen aktivieren.

1. [Anmelden beim Administrationsbereich von Tableau Server](https://help.tableau.com/current/server-linux/de-de/sign_in_server_admin.htm).
    - Wenn Sie nur über eine einzelne Site (Standard) auf Ihrem Server verfügen, klicken Sie auf Einstellungen, und wechseln Sie dann zu Schritt 2.
    - Wenn Sie mehrere Sites auf Ihrem Server haben:
        1. Klicken Sie unter Alle Sites auf Alle Sites verwalten.
        2. Klicken Sie auf die Registerkarte Erweiterungen.
2. Blättern Sie zu Analyse-Erweiterungen, wählen Sie Analyse-Erweiterungen aktivieren aus, und klicken Sie dann auf Speichern.
    
    ![Die Optionen für Analytics-Erweiterungen mit dem aktivierten Kontrollkästchen "Analyseerweiterungen aktivieren".](/tableau/current/de-de/server-linux/de-de/Img/analytics-extension-server.png)

## Konfigurieren einer Verbindung mit Analyse-Erweiterungen

1. [Anmelden beim Administrationsbereich von Tableau Server](https://help.tableau.com/current/server-linux/de-de/sign_in_server_admin.htm).
2. Klicken Sie auf der Seite "Einstellungen" auf die Registerkarte Erweiterungen, und scrollen Sie dann zu Analyse-Erweiterungen. (Navigieren Sie bei Bereitstellungen mit mehreren Sites von Tableau Server zu der Site, an der Sie Analyse-Erweiterungen konfigurieren möchten, und klicken Sie dann auf Einstellungen\>Erweiterungen.)
3. **Nur Bereitstellungen für mehrere Sites**: Sie müssen Analyse-Erweiterungen für jede Site aktivieren. Wählen Sie unter "Analyse-Erweiterungen" die Option Analyse-Erweiterungen für Site aktivieren aus.
4. Klicken Sie unter "Analyse-Erweiterungen" auf Neue Verbindung erstellen.
5. Klicken Sie im Dialogfeld Neue Verbindung auf den Typ der Verbindung, die Sie hinzufügen möchten, und geben Sie dann die Konfigurationseinstellungen für Ihren Analysedienst ein:
    
    ![Das Dialogfeld "Neue Verbindung" mit vier Optionen zur Auswahl des Verbindungstyps: TabPy, Einstein Discovery, RServe und Analytics Extensions API.](/tableau/current/de-de/server-linux/de-de/Img/analytics-extension-site-cx-type.png)
6. Die Optionen, die Sie konfigurieren müssen, hängen von dem gewählten Verbindungstyp ab:
    
    - Für eine Einstein Discovery-Verbindung klicken Sie auf Aktivieren.
    - Für TabPy-, Rserve- und Analyse-Erweiterungen-API-Verbindungen geben Sie die folgenden Informationen ein:
        - Verbindungsname (erforderlich): Geben Sie den Servertyp an, zu dem Sie eine Verbindung herstellen möchten. RSERVE unterstützt Verbindungen zu R über das Rserve-Paket. TABPY unterstützt Verbindungen zu Python über TabPy oder andere Analyse-Erweiterungen.
        - SSL anfordern (empfohlen): Wählen Sie diese Option aus, um die Verbindung zum Analysedienst zu verschlüsseln. Wenn Sie eine `HTTPS`\-URL in dem Feld Hostname angeben, müssen Sie diese Option auswählen.
        - Hostname (erforderlich): Geben Sie den Computernamen oder die URL an, auf dem bzw. unter der der Analysedienst ausgeführt wird. Bei diesem Feld wird die Groß-/Kleinschreibung berücksichtigt.
        - Port (erforderlich): Geben Sie den Port für den Dienst an.
        - Mit Benutzername und Kennwort anmelden (empfohlen): Wählen Sie diese Option aus, um die Anmeldeinformationen (Benutzernamen und Kennwort) anzugeben, die zur Authentifizierung bei dem Analysedienst verwendet werden.
    
    **Wichtig:** Ab Version 2026.3.0 werden neue Rserve-Verbindungen standardmäßig über HTTP anstatt TCP hergestellt.Sie können weiterhin Rserve-Verbindungen über TCP konfigurieren, und obwohl es derzeit keinen Veraltungstermin für TCP-Verbindungen gibt, _werden_ diese eines Tages veraltet sein.
    
    Sobald TCP veraltet ist, erfordern alle Verbindungen zu Rserve HTTP.Wir empfehlen Ihnen, Ihre bestehenden Rserve-TCP-Verbindungen auf HTTP zu migrieren, bevor TCP veraltet ist.Wenn Sie dies jetzt tun, müssen Sie keine weiteren Änderungen vornehmen, sobald Rserve TCP vollständig veraltet ist.Einzelheiten über das Umstellen einer vorhandenen Rserve-Verbindung von TCP auf HTTP finden Sie unter
7. Klicken Sie auf Erstellen.

### Bearbeiten oder Löschen einer Verbindung mit Analytics-Erweiterungen

Um eine Konfiguration zu bearbeiten oder zu löschen, navigieren Sie auf der Registerkarte Erweiterungen Ihrer Site zu Analyse-Erweiterungen.

![Hervorgehobene Symbole "Bearbeiten" und "Löschen" in den Optionen zur Analyseerweiterung.](/tableau/current/de-de/server-linux/de-de/Img/analytics-extension-edit-delete.png)

Klicken Sie auf das Symbol für Bearbeiten oder Löschen, und folgen Sie den Anweisungen zum Ändern der Konfiguration.

## Kundenanforderung: Zwischenzertifikatskette für externen Rserve-Dienst

Sie müssen eine vollständige Zertifikatkette auf Tableau Desktop\-Computern (Windows und Mac) installieren, die eine Verbindung zu einer externen Rserve-Verbindung über Tableau Server herstellen. Diese Anforderung ist darauf zurückzuführen, wie Rserve den Handshake bei sicheren Verbindungen handhabt.

Das Importieren eines Stammzertifikats in Tableau Desktop reicht nicht aus – die gesamte Zertifikatkette muss auf den Clientrechner importiert werden.

## Skriptfehler

Tableau kann nicht sicherstellen, dass Arbeitsmappen mit Analytics-Erweiterung auf Tableau Server korrekt wiedergegeben werden. Unter Umständen gibt es Szenarien, bei denen eine statistische Bibliothek auf dem Computer eines Benutzers verfügbar ist, aber nicht auf der Instanz für Analytics-Erweiterungen, die von Tableau Server verwendet wird.

Eine Warnung wird angezeigt, wenn Sie eine Arbeitsmappe veröffentlichen, die Ansichten enthält, die eine Analytics-Erweiterung verwenden.

Dieses Arbeitsblatt enthält Skripte externer Dienste, die nicht auf der Zielplattform angezeigt werden können, bevor der Administrator eine externe Service-Verbindung konfiguriert.

## Bestimmen der Verwendung von Analyse-Erweiterungen

Ab Version 2021.2 werden Analyse-Erweiterungen-Konfigurationen auf Arbeitsmappenebene zugeordnet. Auf diese Weise können Administratoren benutzerdefinierte Ansichten verwenden, um das Tableau-Repository abzufragen und festzustellen, welche Arbeitsmappen welche Erweiterungen verwenden und wie oft diese verwendet werden.

Dazu müssen sie die Tabelle der Arbeitsmappenverbindungen mit Tabellen verknüpfen, die die Arbeitsmappennutzung anzeigen. Ausführliche Informationen zum Erstellen und Verwenden benutzerdefinierter Verwaltungsansichten finden Sie unter [Erfassen von Daten mit dem Tableau Server-Repository](https://help.tableau.com/current/server-linux/de-de/perf_collect_server_repo.htm) und [Erstellen benutzerdefinierter Verwaltungsansichten](https://help.tableau.com/current/server-linux/de-de/adminview_postgres.htm).

## Andere Artikel in diesem Abschnitt