---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 28d021928994a13fa3bc3da1be331319e73391d21fbb93e50b4a1e3f6e9b9bdb
title: Salesforce Data 360
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/examples_data_cloud.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/examples_data_cloud.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8985f7d925044cfb767365928350727fea661632fa2fb62545c821a00a7a0cfe
description: Connect Tableau to Salesforce Data 360 (formerly Data Cloud) and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Data Cloud
  - Tableau Cloud
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Salesforce Data 360

> [!WARNING]
> 
> Ab 14. Oktober 2025 wird Data Cloud unter der neuen Marke „Data 360“ geführt. Während dieser Umstellung kann es vorkommen, dass Sie in unserer Anwendung und Dokumentation noch Verweise auf Data Cloud finden. Auch wenn der Name neu ist, bleiben die Funktionalität und Inhalte unverändert.

Der Salesforce Data Cloud-Connector wurde mit Tableau Desktop 2023.2 veröffentlicht.Dieser Connector verbindet Tableau nahtlos mit Data Cloud und ist für Tableau Desktop, Tableau Cloud, Tableau Server und Tableau Prep verfügbar.Im Vergleich zum älteren CDP-Connector lässt sich mit dem Salesforce Data Cloud-Connector einfacher eine Verbindung herstellen. Er hat Objektbeschriftungen anstelle von API-Namen und verfügt über beschleunigte Abfragen.

**Hinweis**: Data Cloud hieß zuvor Customer Data Platform (CDP).Der Customer Data Platform-Connector wurde im Oktober 2023 eingestellt, ist für neue Verbindungen in Tableau Desktop 2024.2 nicht mehr verfügbar und wurde aus Tableau Desktop 2024.3 und höher vollständig entfernt.Vorhandene Assets, die den CDP-Connector verwenden, müssen mit dem Salesforce Data Cloud-Connector neu erstellt werden.

Wenn Sie Tableau Desktop 2023.1 oder früher verwenden, finden Sie weitere Informationen unter [Tableau Desktop (Version 2023.1 und früher)](#Tableau).

## Tableau Desktop (Version 2023.2 und höher)

Führen Sie die folgenden Schritte aus, um eine Verbindung zu Salesforce Data 360 herzustellen.

1. Wählen Sie das Menü Daten aus und klicken Sie dann auf Neue Datenquelle.(Wenn Sie Tableau Desktop gerade gestartet haben, ignorieren Sie diesen Schritt.)
2. Wählen Sie im Bereich Verbindung unter dem Abschnitt Mit einem Server den Eintrag Salesforce Data Cloud aus.
3. Melden Sie sich an und erlauben Sie den Zugriff, wenn Sie dazu aufgefordert werden.
4. Wählen Sie den Datenspeicherplatz aus.Datenräume stellen eine logische Trennung der Daten in Data Cloud dar.Datenräume gibt es in Salesforce erst ab der Version vom Juni 2023.
5. Wenn Sie Tableau Desktop 2024.1 oder höher nutzen, verwenden Sie Objekt um nach dem Typ von Data Cloud-Objekt zu filtern, oder wählen Sie Alle Objekte aus.

## Tableau Desktop (Version 2023.1 und früher)

> [!WARNING]
> 
> **Warnung:** Der Customer Data Platform-Connector wurde im Oktober 2023 eingestellt, ist für neue Verbindungen in Tableau Desktop 2024.2 nicht mehr verfügbar und wurde aus Tableau Desktop 2024.3 und höher vollständig entfernt.Vorhandene Assets, die den CDP-Connector verwenden, müssen mit dem Salesforce Data Cloud-Connector neu erstellt werden.

### Schritt 1: Installieren des Salesforce Data Cloud-JDBC-Treibers

**Hinweis:** Version 2023.1 für Tableau Desktop ist nur mit JDBC-Treibern ab Version 18 kompatibel.

1. Laden Sie den aktuellen JDBC-Treiber (die Datei "Salesforce-CDP-jdbc-\[Version\].jar") von der Salesforce CDP-GitHub-Website herunter: [Salesforce-CDP-jdbc](https://github.com/forcedotcom/Salesforce-CDP-jdbc/releases).
2. Verschieben Sie die heruntergeladene Datei (Salesforce-CDP-jdbc-\[Version\].jar) an den folgenden Speicherort:

- Windows: `C:\Program Files\Tableau\Drivers`
- macOS: `/Users/[user]/Library/Tableau/Drivers`

**Anmerkung:** Blenden Sie die Ordner ein, um sie anzuzeigen.

### Schritt 2: Zugriff von Tableau zu Salesforce aktivieren

Tableau nutzt beim Herstellen einer Verbindung zu Salesforce das Feature „Verbundene App“.Der Zugriff ist auf Salesforce-Benutzer beschränkt, denen bestimmte Berechtigungssätze oder Profile zugewiesen sind, wenn Salesforce so konfiguriert ist, wie unter [Steuern des Zugriffs von Tableau in Salesforce](https://help.salesforce.com/s/articleView?id=004691758&type=1) in der Salesforce-Wissensdatenbank beschrieben.

### Schritt 3: Herstellen einer Verbindung mit Salesforce Data 360 in Tableau Desktop

1. Starten Sie Tableau Desktop (2021.1 oder höher).
2. Klicken Sie auf Verbinden, Mit einem Server und wählen Sie Salesforce CDP aus.
3. Vergewissern Sie sich im Dialogfeld "Salesforce CDP", dass _OAuth_ im Abschnitt Authentifizierung und _https://login.salesforce.com_ im Abschnitt OAuth-Instanz-URL ausgewählt ist.
4. Wählen Sie Sign In (Anmelden) aus, um ein Fenster in einem Webbrowser zu öffnen.
5. Melden Sie sich mit Ihrem Benutzernamen und Kennwort bei Salesforce an.
6. Wählen Sie Allow (Zulassen) aus.
7. Schließen Sie das Browserfenster.

Tableau Desktop ist jetzt mit Salesforce Data 360 verbunden, und Sie können Tableau-Vorgänge durchführen.

## Tableau Cloud und Tableau Server

Das Herstellen einer Verbindung in der Webdokumenterstellung von Tableau Cloud erfolgt ähnlich wie in Tableau Desktop.

- **Tableau Cloud:**[Verbinden von Tableau Cloud-Webdokumenterstellung mit Data Cloud](https://help.tableau.com/current/online/de-de/config_oauth_sfdc_cdp_online.htm)

In Tableau Server sind zusätzliche Konfigurationsschritte erforderlich.Verwenden Sie die folgenden Links, um mehr zu erfahren.

- **Tableau Server (Windows)**: [Verbinden von Tableau Server mit Data Cloud](https://help.tableau.com/current/server/de-de/config_oauth_sfdc_cdp.htm)
- **Tableau Server (Linux)**: [Verbinden von Tableau Server mit Data Cloud](https://help.tableau.com/current/server-linux/de-de/config_oauth_sfdc_cdp.htm)

## Nächste Schritte

### Verwenden von Beschleunigern für schnelle Dateneinblicke

Mithilfe von Beschleunigern können Sie Ihre Daten schnell visualisieren.Tableau-Beschleuniger sind vorgefertigte Dashboards, die Ihnen helfen sollen, einen schnellen Einstieg in die Datenanalyse zu erhalten.Zugeschnitten auf spezifische Branchen und Unternehmensanwendungen.Beschleuniger werden mit Beispieldaten erstellt, die Sie gegen Ihre eigenen Daten austauschen können, so dass Sie mit minimalem Aufwand Erkenntnisse gewinnen können.Beschleuniger sind auf [Tableau Exchange](https://exchange.tableau.com/de-DE) verfügbar.Weitere Informationen zu Beschleunigern finden Sie unter [Verwenden von Beschleunigern, um Daten schnell zu visualisieren](https://help.tableau.com/current/online/de-de/accelerators.htm).Optional können Sie die folgenden Salesforce Data Cloud-Beschleuniger ausprobieren.

#### Der Identitätsauflösungsbeschleuniger von Salesforce Data Cloud

Sie können den Identitätsauflösungsbeschleuniger verwenden, um herauszufinden, wie die Identitätsauflösung in Salesforce Data Cloud für Ihr Unternehmen funktioniert.Sie können Ihre aufgenommenen Quellen, ihren Beitrag zu einheitlichen Personen und ihre Zusammensetzung anzeigen.Weitere Informationen dazu finden Sie unter [Identitätsauflösung in Salesforce Data Cloud](https://exchange.tableau.com/products/624).

#### Der E-Mail-Marketing-Kampagnenbeschleuniger von Salesforce Data Cloud

Mit dem CDP E-Mail-Marketing-Kampagnenbeschleuniger können Sie die Effizienz Ihrer E-Mail-Kampagnen End-to-End überwachen.Sie können Kampagnen mit den höchsten Konversionen, E-Mail-Trends im Laufe der Zeit und mehr untersuchen.Weitere Informationen finden Sie unter [E-Mail-Marketingkampagnen in Salesforce Data Cloud](https://exchange.tableau.com/products/688).

#### Der Kundenengagement-Beschleuniger von Salesforce Data Cloud

Dieser Beschleuniger ist ein exploratives Dashboard, das Marketing- und Vertriebsteams einen umfassenden Überblick über das Engagement von Kunden über die folgenden Kanäle gibt.

- Vertrieb
- E-Mail
- Nachrichten (SMS)
- Website
- Push-Benachrichtigungen

Der Beschleuniger hilft diesen Teams, die besten Kanäle für die Interaktion mit dem Kunden auszuwählen, relevante Botschaften zu entwickeln und positive Kundenerlebnisse zu schaffen, um die Loyalität und Kundenbindung zu erhöhen.Weitere Informationen dazu finden Sie unter [Kundenengagement in Salesforce Data Cloud](https://exchange.tableau.com/products/727).

### Siehe auch:

- Salesforce-Hilfe: [Einrichten von Tableau in Customer Data Platform](https://help.salesforce.com/s/articleView?id=sf.c360_a_set_up_tableau_connected_app.htm&type=5)
- Salesforce-Hilfe: [Verwenden von Customer Data Platform-Daten in Tableau](https://help.salesforce.com/s/articleView?id=sf.c360_a_using_customer_360_aud_data_in_tableau.htm&type=5)