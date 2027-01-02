---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: aeffc9b18547323f8928933308767db172f418e759e5e5e5543723ca9e663877
title: Aktualisieren von Bridge-Verbindungsinformationen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/to_sync_client_settings.md
canonical_url: https://help.tableau.com/current/online/de-de/to_sync_client_settings.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cdf02d9ca0b4c1c007f016e253eaf6a1d7bc57f6f0c612ca56f594f0a23e63e0
description: Update connection information for Tableau Bridge data sources.
products:
  - Tableau Cloud
---
[Zum Hauptinhalt springen](#main-content)

# Aktualisieren von Bridge-Verbindungsinformationen

In diesem Thema wird beschrieben, wie ein Datenquelleneigentümer die Verbindungsinformationen für eine Datenquelle aktualisieren kann, die eine Verbindung mit privaten Netzwerkdaten herstellt.

**Hinweis:** Informationen zu Verbindungsinformationen für virtuelle Verbindungen finden Sie unter [Erstellen einer virtuellen Verbindung](https://help.tableau.com/current/online/de-de/dm_vconn_create_conn.htm).

## Einbetten oder Aktualisieren von Datenbankanmeldeinformationen

Damit Live-Abfragen und geplante Aktualisierungen wie erwartet ausgeführt werden können, müssen bei Datenquellen, die eine Benutzerauthentifizierung erfordern, die Datenbankanmeldeinformationen in die Datenquelle eingebettet sein.

Sie können Datenbankanmeldeinformationen für Ihre Datenquelle auf zwei Arten einbetten: 1) während der Veröffentlichung von Tableau Desktop oder 2) nach der Veröffentlichung über die Registerkarte "Verbindung" der Datenquelle in Tableau Cloud. Im folgenden Verfahren wird beschrieben, wie Datenbankanmeldeinformationen in Tableau Cloud eingebettet werden. Weitere Informationen zum Einbetten von Datenbankanmeldeinformationen in Tableau Desktop finden Sie unter [Einrichten von Anmeldeinformationen für den Zugriff auf Ihre veröffentlichten Daten](https://help.tableau.com/current/pro/desktop/de-de/publishing_sharing_authentication.htm).

1. Melden Sie sich bei Tableau Cloud an, und navigieren Sie zu Ihrer Datenquelle.
2. Klicken Sie auf der Datenquellenseite auf die Registerkarte Verbindungen.
3. Aktivieren Sie das Kontrollkästchen neben der Verbindung, klicken Sie auf das Menü "Aktionen" und wählen Sie Verbindung bearbeitenaus.
4. Geben Sie im Dialogfeld "Verbindung bearbeiten" die Datenbankanmeldeinformationen ein, die für den Zugriff auf die Daten erforderlich sind, und klicken Sie auf Speichern.

### Einbetten oder Aktualisieren von Datenbankanmeldeinformationen für Bridge-Legacy-Zeitpläne

Wenn Sie **Bridge-Legacy-Zeitpläne** zum Aktualisieren Ihrer Datenquellen verwenden, müssen Sie die Datenbankanmeldeinformationen in die Verbindungsinformationen im Bridge-Client einbetten. Diese Aufgabe muss auch dann ausgeführt werden, wenn Sie die Datenbankanmeldeinformationen zum Zeitpunkt der Veröffentlichung in Tableau Desktop eingebettet haben.

1. Öffnen Sie die Windows-Taskleiste und klicken Sie auf das Bridge-Symbol, um den Client zu öffnen.
2. Zeigen Sie mit dem Mauszeiger auf die Datenquelle und klicken Sie auf das Symbol **Bearbeiten** (![](/tableau/current/de-de/online/de-de/Img/to_sync_edit_icon.png)).
3. Geben Sie im Dialogfeld die Datenbankanmeldeinformationen ein, die für den Zugriff auf die Daten erforderlich sind, und klicken Sie dann auf **Speichern**.

## Ändern des Dateipfads für eine Datenquelle

Unter den folgenden Umständen müssen Sie möglicherweise den Dateispeicherort aktualisieren, auf den der Client verweist:

- **Speicherort der Quelldatei hat sich geändert**
- **Datenquelle wurde über ein zugeordnetes Laufwerk veröffentlicht:** Wenn ein zum Ausführen der Aktualisierung verwendeter Client im Dienstmodus ausgeführt wird und die Datenquelle über ein zugeordnetes Laufwerk veröffentlicht wurde, muss der durch den Client referenzierte Dateipfad auf den vollständigen UNC-Pfad aktualisiert werden. Das Windows-Dienstkonto, unter dem der Client-Dienst ausgeführt wird, benötigt ebenfalls Zugriff auf den UNC-Pfad der Datei. Wir empfehlen dringend, dass im Anwendungsmodus ausgeführte Clients auch für die zugehörigen dateibasierten Datenquellen auf den UNC-Pfad verweisen.

Wenn Sie Bridge-Aktualisierungszeitpläne verwenden, können Sie den Pfad der Datenquelldatei ändern, um den vollständigen UNC-Pfad (Universal Naming Convention) zu verwenden, indem Sie die folgenden Schritte ausführen:

1. Laden Sie die Datenquelle von Tableau Cloud herunter.
2. Starten Sie Tableau Desktop.
3. Öffnen Sie die veröffentlichte Datenquelle oder Arbeitsmappe.
4. Navigieren Sie zur Registerkarte Datenquellen.
5. Klicken Sie mit der rechten Maustaste auf den Namen der Datenquelle und wählen Sie dann Verbindung bearbeiten aus.
6. Geben Sie im Dateinavigatorfenster und im Dateipfadfeld den UNC-Pfad zur Datei ein. Zum Beispiel: \\\\Servername\\datasource.xls.
7. Wählen Sie Server > Datenquelle veröffentlichen aus, um die Datenquelle zu veröffentlichen.

Sie können bestätigen, dass der UNC-Pfad für die Datenquelle in Tableau Desktop erkannt wird, indem Sie mit der rechten Maustaste auf die Datenquelle klicken und Eigenschaften auswählen.

### Ändern des Dateipfads für (legacy)

Wenn Sie den **Bridge (Legacy)**\-Zeitplan zum Aktualisieren verwenden, wird der Speicherort der Datei mit der Datenquelle gespeichert.

Mit dem folgenden Verfahren können Sie den Dateipfad für die Datenquelle ändern.

1. Öffnen Sie die Windows-Taskleiste und klicken Sie auf das Bridge-Symbol, um den Client zu öffnen.
2. Zeigen Sie mit dem Mauszeiger auf die Datenquelle und klicken Sie auf das Symbol **Bearbeiten** (![](/tableau/current/de-de/online/de-de/Img/to_sync_edit_icon.png)).
    
    ![Bibliotheksdaten mit Bearbeitungs- und Kalendersymbolen.](/tableau/current/de-de/online/de-de/Img/bridge_client_editpath.png)
3. Geben Sie im Dialogfeld die Pfadpositionsinformationen ein und klicken Sie dann auf Speichern.
    
    ![Ein Dialogfeld mit einem Dateipfad-Eingabefeld und Optionen zum Speichern oder Abbrechen.](/tableau/current/de-de/online/de-de/Img/bridge_client_filepath.png)

## Verwenden von .tdc-Dateien für generische JDBC- oder ODBC-Verbindungen

Mit den unten beschriebenen Schritten können Sie sicherstellen, dass Anpassungen für generische JDBC- oder ODBC-Verbindungen, die über eine Tableau Datasource Customization (TDC)-Datei aktiviert wurden, auch von Bridge verwendet werden.

Schritt 1: Generische JDBC- oder ODBC-Verbindung anpassen

Wenn Sie mit den Anpassungen, die Sie an Ihren JDBC- und ODBC-Verbindungen vornehmen können, und mit dem Erstellen einer TDC-Datei noch nicht vertraut sind, lesen Sie [Anpassen und Optimieren einer Verbindung](https://help.tableau.com/current/pro/desktop/de-de/connect_customize.htm) in der Tableau-Hilfe.

Schritt 2: TDC-Datei im Verzeichnis "Eigenes Tableau Bridge-Repository" speichern

Damit Bridge die für generische ODBC- oder JDBC-Verbindungen angegebenen Anpassungen verwenden kann, müssen Sie die TDC-Datei an dem im folgenden Verfahren angegebenen Pfad speichern. Um JDBC- oder ODBC-Verbindungen über Bridge-Pools zu aktualisieren, muss dieser Schritt für alle Clients im Pool durchgeführt werden.

1. Navigieren Sie auf dem Computer, auf dem der Client installiert ist, zum Ordner Datasources im Verzeichnis "Eigenes Tableau Bridge-Repository".
    
    Der Standardspeicherort für das Datenverzeichnis ist
    
    - Windows: `C:\Users\myuser\Documents\My Tableau Bridge Repository\Datasources`
    - Linux: `/root/Documents/My_Tableau_Bridge_Repository/Datasources/`
2. Legen Sie die TDC-Datei (.tdc) in den Ordner Datasources.
3. Beenden Sie den Client und starten Sie ihn neu, damit die Änderungen wirksam werden. Die Methode zum Neustarten des Clients ist davon abhängig, ob der Client im Anwendungs- oder Dienstmodus ausgeführt wird.
    
    - Im Anwendungsmodus: Wählen Sie im Client-Menü die Option Beenden aus.
    - Im Dienstmodus: Wählen Sie im Dropdown-Menü "Modus" die Option Anwendung aus, und wählen Sie dann im Client-Menü die Option Beenden aus.
4. Wiederholen Sie die Schritte 1 bis 3 für alle Clients im Pool.

**Hinweise:**

- Weitere Informationen zum Erstellen und Anpassen einer TDC-Datei finden Sie im Tableau Desktop\-Hilfethema [Anpassen und Optimieren einer Verbindung](https://help.tableau.com/current/pro/desktop/de-de/connect_customize.htm).
- Nachdem Sie die TDC-Datei am erforderlichen Speicherort gespeichert haben, werden die Anpassungen für alle generischen JDBC- oder ODBC-Verbindungen auf dieselben zugrunde liegenden Daten angewendet.
- Um festzustellen, ob die TDC-Datei verwendet wird, können Sie die Client-Protokolldateien (C:\\Users\\jsmith\\Documents\\Eigenes Tableau Bridge-Repository\\Logs) auf einen der folgenden Protokolleinträge überprüfen:
    
    - `Found matching TDC`
    - `Applying customization for genericjdbc` oder `Applying customization for genericodbc`

## Ändern des Verbindungstyps

Eine Datenquelle kann einen von zwei Verbindungstypen verwenden: Direkt- oder Extraktverbindung. Der Verbindungstyp bestimmt die Häufigkeit, mit der die Inhalte aktualisiert werden können, um die Änderungen in den zugrunde liegenden Daten widerzuspiegeln. Abhängig von den Daten, mit denen eine Verbindung hergestellt wird, können einige Datenquellen über Direkt- oder Extraktverbindungen verfügen, andere Datenquellen können jedoch nur über Extraktverbindungen. Weitere Informationen finden Sie unter [Konnektivität mit Bridge](https://help.tableau.com/current/online/de-de/to_sync_local_data.htm).

Informationen zum Ändern des Verbindungstyps einer eingebetteten Datenquelle einer Arbeitsmappe finden Sie unter [Bearbeiten der Datenquelle](https://help.tableau.com/v0.0/online/en-us/to_bridge_eds.htm#editing-the-data-source).

## Reparieren von Verbindungen

Manchmal funktionieren Verbindungen aus verschiedenen Gründen nicht mehr richtig. Wenn dieser Fall eintritt, wird eine Warnung im Client angezeigt, die möglicherweise Informationen zur Ursache des Problems enthält. Wenn die Warnung jedoch keine Informationen zur Fehlerbehebung bereitstellen kann und Ihr Client im Dienstmodus ausgeführt wird, können Sie mit der Option Reparieren versuchen, die Verbindungen zurückzusetzen.

1. Öffnen Sie die Windows-Taskleiste und klicken Sie mit der rechten Maustaste auf das Bridge-Symbol.
2. Wählen Sie im Dropdown-Menü Reparieren aus. Hierdurch wird der Dienst angehalten und neu gestartet, wodurch das Problem möglicherweise bereits behoben wird.