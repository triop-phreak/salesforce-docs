---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a3d9fa44387833415863f9f6309111cee62cd53ed096a055b54939a549115275
title: Apache Impala
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/examples_apache_impala.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/examples_apache_impala.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ab87bb7f67b1c7159ddf8637a272f15ab55a17bde4d2fcff5e050a302e9a2cbc
description: Connect Tableau to open-source Apache Impala and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Apache Impala

In diesem Artikel wird beschrieben, wie Sie Tableau mit der Open-Source-Software Apache Impala verbinden und die Datenquelle einrichten.

## Voraussetzungen

Stellen Sie zunächst diese Verbindungsinformationen zusammen:

- Den Namen des Servers, auf dem die Datenbank gehostet wird, zu der Sie eine Verbindung herstellen möchten, und die Portnummer
- Authentifizierung:
    
    - Keine
    - LDAP
    - Integriert (Kerberos)
- Benutzername und Passwort hängen von der gewählten Authentifizierungsmethode ab
- Transportmodus
- Datenbank
- Thrift-Protokollversion
- Soll eine Verbindung zu einem SSL-Server hergestellt werden?

### Treiber erforderlich

Damit dieser Connector mit der Datenbank kommunizieren kann, wird ein Treiber benötigt. Wenn der Treiber nicht auf Ihrem Computer installiert ist, wird in Tableau eine Meldung im Verbindungsdialogfeld angezeigt, die einen Link zu der Seite [Treiber herunterladen](https://www.tableau.com/de-de/support/drivers) enthält. Dort finden Sie Treiber-Links und Installationsanweisungen.

## Herstellen der Verbindung und Einrichten der Datenquelle

1. Starten Sie Tableau und wählen Sie unter Verbinden die Option Apache Impala aus. Um eine vollständige Liste der Datenverbindungen anzuzeigen, wählen Sie unter Mit einem Server die Option Mehr aus. Gehen Sie dann wie folgt vor:
    
    1. Geben Sie den Namen des **Servers** und den **Port** ein.
    2. Wählen Sie eine **Authentifizierungsmethode** aus und geben Sie einen Benutzernamen und ein Kennwort ein, wenn Sie dazu aufgefordert werden.
    3. Wählen Sie einen **Transportmodus**
    4. (Optional) Geben Sie eine **Datenbank** ein, zu der eine Verbindung hergestellt werden soll.
    5. Legen Sie **SSL verwenden** auf **True** fest, wenn SSL erforderlich ist.
    6. (Optional) Geben Sie das SSL-Serverzertifikat im vollständigen PEM-Format an oder geben Sie einen lokalen Dateipfad zum Zertifikat an. Wenn keine Angabe erfolgt, werden alle Zertifikate akzeptiert, denen das Gerät vertraut.
    7. Wählen Sie eine **Thrift-Protokollversion** aus.
    8. Wählen Sie **Anmelden** aus.
        
        **Note:** Wenn Tableau keine Verbindung herstellen kann, überprüfen Sie die Richtigkeit Ihrer Anmeldeinformationen. Wenn Sie immer noch keine Verbindung herstellen können, wenden Sie sich an Ihren Datenbank- oder Netzwerkadministrator.
2. Gehen Sie auf der Datenquellenseite wie folgt vor:
    
    1. (Optional) Wählen Sie den Datenquellennamen oben auf der Seite aus und geben Sie dann einen eindeutigen Datenquellennamen ein.
    2. Wählen Sie in der Dropdown-Liste „Datenbank“ eine Datenbank aus.
    3. Wählen Sie unter „Tabelle“ eine Tabelle aus, oder geben Sie im Suchfeld einen Teil des Namens ein, um nach der Tabelle zu suchen.
    4. Ziehen Sie die Tabelle in den Arbeitsbereich, und klicken Sie dann auf die Blattregisterkarte, um Ihre Analyse zu starten.

## Siehe auch

- [Einrichten von Datenquellen](https://help.tableau.com/current/pro/desktop/de-de/datasource_prepare.htm) – fügen Sie dieser Datenquelle weitere Daten hinzu oder bereiten Sie Ihre Daten vor der Analyse vor.
- [Erstellen von Diagrammen und Analysieren von Daten](https://help.tableau.com/current/pro/desktop/de-de/design_and_analyze.htm) – Beginnen Sie mit Ihrer Datenanalyse.