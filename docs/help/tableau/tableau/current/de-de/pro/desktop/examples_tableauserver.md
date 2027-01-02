---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f27a53c3bb6d5f48967d410570c2c778937bf8cb9128d6d85c4c55436870bd7f
title: Herstellen einer Verbindung zu Daten mithilfe von Tableau Server oder Tableau Cloud
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/examples_tableauserver.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/examples_tableauserver.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cb220397a74456aba63fd36326012070b249bce0048396e13a26488844ee8678
description: Connect to published data sources by signing in to Tableau Server or Tableau Cloud.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Prep
---
[Zum Hauptinhalt springen](#main-content)

# Herstellen einer Verbindung zu Daten mithilfe von Tableau Server oder Tableau Cloud

Wann Tableau Catalog in Ihrer Umgebung aktiviert ist, stehen zusätzliche Verbindungsoptionen zur Verfügung.Weitere Informationen finden Sie unter „Über Tableau Catalog“ in der Hilfe zu [Tableau Server](https://help.tableau.com/current/server/de-de/dm_catalog_overview.htm) oder [Tableau Cloud](https://help.tableau.com/current/online/de-de/dm_catalog_overview.htm) sowie unter „Über virtuelle Verbindungen und Datenrichtlinien“ in der Hilfe zu [Tableau Server](https://help.tableau.com/current/server/de-de/dm_vconn_overview.htm) oder [Tableau Cloud](https://help.tableau.com/current/online/de-de/dm_vconn_overview.htm) und unter [Herstellen einer Verbindung mit veröffentlichten Datenquellen](https://help.tableau.com/current/prep/de-de/prep_connect.htm#published_datasource) in der Hilfe zu Tableau Prep Builder.

## Herstellen einer Verbindung von Tableau Desktop aus

1. Starten Sie Tableau Desktop und wählen Sie im Bereich Verbinden unter Suche nach Daten die Option Tableau Server.
2. Geben Sie zum Herstellen einer Verbindung zu Tableau Server den Namen des Servers ein, und wählen Sie dann Verbinden aus.
    
    Um eine Verbindung zu Tableau Cloud herzustellen, wählen Sie die Option Tableau Cloud unter Schnellverbindung aus.
    
    ![Dialogfeld "Tableau Server-Anmeldung"](/tableau/current/de-de/pro/desktop/de-de/Img/examples_tableau_server_sign_in.png)
    
    **Tipp:** Wenn Sie sich nicht abmelden, speichert Tableau Desktop Ihre Serververbindung, und Sie können daher Schritt 3 überspringen.Sie können ihn auch auslassen, wenn Kerberos auf Tableau Server aktiviert ist, und Ihr PC über gültige Anmeldeinformationen verfügt.Weitere Informationen finden Sie unter [Automatisches Aufrechterhalten der Verbindung zwischen Tableau Desktop und Tableau Cloud oder Tableau Server](https://help.tableau.com/current/pro/desktop/de-de/sign_in_server.htm#Automati).
3. So melden Sie sich an:
    - Geben Sie für Tableau Server Ihren Benutzernamen und das Kennwort ein.
    - Geben Sie für Tableau Cloud Ihre E-Mail-Adresse und das Kennwort ein.
4. Wählen Sie die Daten aus, zu denen eine Verbindung hergestellt werden soll.Das Dialogfeld Suche nach Daten zeigt eine scrollbare Liste der verschiedensten beliebten Inhalte an.Wenn Sie eine Datenmanagement\-Lizenz haben, können Sie eine virtuelle Verbindung zu Daten herstellen, und wenn Sie Datenmanagement mit aktiviertem Tableau Catalog haben, können Sie auch Verbindungen zu externen Assets wie Datenbanken, Dateien und Tabellen herstellen.
    
    Das responsive Suchfeld zeigt eine Liste mit Vorschlägen an, die aktualisiert wird, während Sie Text eingeben.Filtern Sie die Ergebnisse nach dem Datentyp, Zertifizierungsstatus oder anderen Filtern, die von dem ausgewählten Datentyp abhängen.So können Sie beispielsweise bei einigen Datentypen nach Tags, Verbindungstyp, Datenqualitätswarnungen oder anderen Kriterien filtern.Ältere Versionen des Dialogfeldes sehen etwas anders aus, aber die grundlegende Funktionalität ist ähnlich.
    
    ![Seite für die Suche nach Daten](/tableau/current/de-de/pro/desktop/de-de/Img/search_for_data_desktop.png)
    
    Hinweis:
    
    - Daten, für die Sie keine Verbindungsberechtigungen haben, sind nicht verfügbar (grau).
    - Externe Assets (Datenbanken, Dateien und Tabellen) sind nicht verfügbar (grau), bis Catalog ihre Aufnahme abgeschlossen hat.
    - Wenn Sie eine (mehrdimensionale) Cube-Datenquelle verwenden, wird das Dialogfeld "Lokale Kopie erstellen" angezeigt, und Sie müssen erst eine lokale Kopie der Daten erstellen, bevor Sie mit Ihrer Analyse beginnen können.
    - In der Webdokumenterstellung können Sie eine Verbindung mit einer Teilmenge der von Tableau Desktop unterstützten Daten-Connectoren herstellen.Wenn eine Datenquelle, Datenbank, Datei oder Tabelle ausgegraut ist, können Sie keine Verbindung von Tableau Server oder Tableau Cloud aus herstellen.Sie können jedoch über den Tableau Desktop\-Bereich "Verbinden" eine Verbindung herstellen, wenn Sie über die entsprechenden Berechtigungen verfügen.
5. Nachdem Sie die Daten ausgewählt haben, mit denen Sie sich verbinden möchten, klicken Sie auf Verbinden.
6. Wählen Sie die Blattregisterkarte aus, um Ihre Analyse zu starten.

Datenquellen, die in Tableau Server oder Tableau Cloud veröffentlicht sind, werden im Datenbereich mit einem Tableau-Symbol angezeigt.

![Beispiel für Tableau-Symbol](/tableau/current/de-de/pro/desktop/de-de/Img/examples_tableau_server_icon.png)

Sie könnten eine lokale Kopie der Datenquelle herunterladen, sodass Sie z. B. offline arbeiten oder Änderungen an einer Datenquelle vornehmen können, ohne das Original zu verändern.Wählen Sie zum Herunterladen einer lokalen Kopie im Menü Daten die Datenquelle aus, und wählen Sie anschließend die Option Lokale Kopie erstellen aus.Daraufhin wird dem Datenbereich ein Duplikat der Datenquelle hinzugefügt.

## Anmelden bei einem Mac

Bei Verwendung von Tableau Desktop auf einem Mac: Verwenden Sie beim Eingeben des Servernamens für die Verbindung einen vollständig qualifizierten Domänennamen (z. B. „mydb.test.ourdomain.lan“) anstelle eines relativen Domänennamens (z. B. „mydb“ oder „mydb.test“).

Alternativ können Sie die Domäne der Liste der Suchdomänen für den Mac-Computer hinzufügen, sodass Sie zur Herstellung einer Verbindung nur den Servernamen angeben müssen. Zum Aktualisieren der Liste der Suchdomänen gehen Sie zu System-Voreinstellungen > Netzwerk > Erweitert, und öffnen Sie dann die Registerkarte DNS.

## Herstellen einer Verbindung zu veröffentlichten Datenquellen während der Webdokumenterstellung

Tableau Desktop\-Benutzer, die Datenverbindungen für Tableau erstellen und anpassen, können ihre Datenquellen in Tableau Server oder Tableau Cloud veröffentlichen.Durch das Veröffentlichen können Daten für Kollegen freigegeben werden, einschließlich der Kollegen, die Tableau Desktop nicht nutzen, jedoch über die Berechtigung zum Bearbeiten von Arbeitsmappen in der Webbearbeitungsumgebung verfügen.

Wenn Sie über die Berechtigung zum Bearbeiten von Arbeitsmappen in einem Browser verfügen, führen Sie diese Schritte aus, um eine Verbindung zu veröffentlichten Datenquellen herzustellen, wenn Sie in Tableau Server oder Tableau Cloud angemeldet sind.Für weitere Informationen siehe [Tableau-Ansichten im Web bearbeiten](https://help.tableau.com/current/pro/desktop/de-de/web_author_build_view.htm) und [Tableau im Web verwenden](https://help.tableau.com/current/pro/desktop/de-de/web_author_home.htm).

**Hinweis**: Für eine Verbindung mit Daten benötigen Sie Berechtigungen zum Erstellen und Bearbeiten von Ansichten.

### Hinzufügen weiterer Daten zu einer bestehenden Ansicht

1. Wählen Sie in einer Tableau Server- oder Tableau Cloud-Site eine Ansicht zum Bearbeiten aus.
2. Klicken Sie im Bearbeitungsmodus auf das Symbol für Neue Datenquelle![Symbol für neue Datenquelle.](/tableau/current/de-de/pro/desktop/de-de/Img/datasource_using1.png).
3. Auf der Seite Mit Daten verbinden hängen die Optionen, die Sie sehen und auswählen können, von Ihren Berechtigungen ab:
    - Auf dieser Seite.Wählen Sie eine veröffentlichte Datenquelle aus der Liste und wählen Sie dann Datenquelle hinzufügen.
        
        Wenn Tableau Catalog in Ihrer Umgebung aktiviert ist, können Sie Datenquellen, Datenbanken und Dateien oder Tabellen und Objekte aus der Dropdown-Liste Content-Typ auswählen.Wählen Sie dann die Datei aus, zu der Sie eine Verbindung herstellen möchten, und klicken Sie auf Verbinden.
    - Dateien.Ziehen Sie eine Datei per Drag & Drop, oder laden Sie eine von Ihrem Computer hoch.
    - Konnektoren:Verbinden Sie sich mit Ihren Daten über einen der aufgeführten Konnektoren.

### Erstellen einer Arbeitsmappe mit einer veröffentlichten Datenquelle

Sie können auch eine Verbindung mit einer veröffentlichten Datenquelle herstellen, wenn Sie eine neue Arbeitsmappe erstellen.

1. Navigieren Sie in einer Tableau Server oder einer Tableau Cloud-Site zu der Seite Durchsuchen und wählen Sie in der Dropdown-Liste den Eintrag Alle Datenquellen aus.
2. Aktivieren Sie in der Liste das Kontrollkästchen neben den Daten, die Sie verwenden möchten.
3. Wählen Sie oben auf der Seite im Dropdown-Menü Aktionen die Option Neue Arbeitsmappe.

Für weitere Informationen über die Verbindung zu Daten bei der Webdokumenterstellung, siehe [Creators: Herstellung einer Verbindung zu Daten im Web](https://help.tableau.com/current/pro/desktop/de-de/creator_connect.htm).