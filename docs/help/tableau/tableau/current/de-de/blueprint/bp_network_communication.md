---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 84048729e5d60e4b840f8a4d26c2039de8dd1f08528a95ec57b7a3c3f6189e15
title: Netzwerkkommunikation
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/blueprint/bp_network_communication.md
canonical_url: https://help.tableau.com/current/blueprint/de-de/bp_network_communication.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cf88e8dbca3e4a91902eb378c7420756e618ba552d7cef188a316eb638952799
description: Blueprint guidance on Tableau Server network interfaces and configuring SSL to secure communication.
---
[Zum Hauptinhalt springen](#main-content)

# Netzwerkkommunikation

> [!TIP]
> 
> Dieser Inhalt ist Teil von Tableau Blueprint – einem Framework, mit dem Sie genauer unter die Lupe nehmen können, wie Ihr Unternehmen Daten nutzt, um mehr Nutzen daraus zu ziehen. Starten Sie zunächst mit unserer [Einschätzung](https://www.tableau.com/de-de/learn/webinars/tableaus-blueprint-self-assessment).

## Tableau Server

Es gibt drei Hauptschnittstellen für Netzwerke in Tableau Server:

- Schnittstelle zwischen Client und Tableau Server: Der Client kann ein Webbrowser, Tableau Mobile, Tableau Desktop, Tableau Prep Builder oder ein tsm-Dienstprogramm ([Windows](https://help.tableau.com/current/server/de-de/tsm.htm) | [Linux](https://help.tableau.com/current/server-linux/de-de/tsm.htm)) bzw. ein tabcmd-Dienstprogramm ([Windows](https://help.tableau.com/current/server/de-de/tabcmd.htm) | [Linux](https://help.tableau.com/current/server-linux/de-de/tabcmd.htm)) sein.
- Tableau Server zu Ihren Datenbanken: Zum Aktualisieren von Datenextrakten oder zum Verwalten von Datenbankdirektverbindungen muss Tableau Server mit Ihren Datenbanken kommunizieren können.
- Kommunikation zwischen Serverkomponenten: Dies betrifft nur verteilte Bereitstellungen.

Sie müssen SSL konfigurieren, um einen sicheren Zugriff auf Tableau Server zu gewährleisten und um sicherzustellen, dass vertrauliche Informationen, die zwischen dem Server und Tableau-Clients übergeben werden, geschützt sind. Weitere Informationen finden Sie unter „Netzwerksicherheit“ ([Windows](https://help.tableau.com/current/server/de-de/security_net.htm) | [Linux](https://help.tableau.com/current/server-linux/de-de/security_net.htm)) und „Ports“ ([Windows](https://help.tableau.com/current/server/de-de/ports.htm) | [Linux](https://help.tableau.com/current/server-linux/de-de/ports.htm)). Beispiele für die SSL-Konfiguration für die Branchenstandard-Referenzarchitektur finden Sie in Teil 6 des Bereitstellungshandbuchs zu Tableau Server Enterprise, [Teil 6 – Konfiguration nach der Installation](https://help.tableau.com/current/guides/enterprise-deployment/de-de/edg_part6.htm).

### Schützen lokaler Server

Wenn Sie verhindern möchten, dass Benutzer mit Berechtigungen zum Veröffentlichen und/oder Erkunden eine Verbindung zu Tableau Server-Ressourcen herstellen, auf die sie nicht zugreifen dürfen sollten, führen Sie die folgenden Schritte aus, um Ihre lokale Server entsprechend zu konfigurieren und zu schützen.

1. Erstellen Sie ein PostgreSQL-Benutzerkonto.
2. Benennen Sie es mit „tbladminviews“.
3. Wählen Sie die Berechtigungen mit dem geringsten Umfang für Verwaltungsansichten aus.
4. Ändern Sie die Arbeitsmappenvorlagen für Verwaltungsansichten, damit tbladminviews anstelle von tblwgadmin verwendet wird.
5. Fügen Sie die Richtlinie für die Verbindungs-IP hinzu, um private (nicht routingfähige) IP-Adressen auszuschließen:
    
    1. Ändern Sie die Standardregel für die Verbindungs-IP in „Allow“ (Zulassen):
        
        tsm configuration set -k ConnectionIPDefaultRule=ALLOW
    2. Schließen Sie private (nicht routingfähige) IP-Adressen aus:
        
        tsm configuration set -k ConnectionIPDenyRanges=127.0.0.1,192.168.0.0-192.168.255.255,172.16.0.0-172.31.255.255,10.0.0.0-10.255.255.255

## Tableau Cloud

Die gesamte Kommunikation mit Tableau Cloud wird für eine sichere Datenübertragung mithilfe von SSL verschlüsselt. Dazu gehören folgende Clients: ein Webbrowser, Tableau Desktop, Tableau Prep Builder, Tableau Bridge, Tableau Mobile und das [tabcmd](https://help.tableau.com/current/online/de-de/tabcmd_cmd.htm)\-Dienstprogramm. Tableau Cloud unterstützt TLS 1.2 und höher. Verschiedene Verschlüsselungstechniken gewährleisten die Sicherheit vom Browser über die Serverschicht bis zum Repository und zurück. Außerdem verfügt Tableau über etliche integrierte Sicherheitsmechanismen, um Spoofing, Hijacking und SQL-Injection-Angriffe zu verhindern, und Tableau testet und regagiert aktiv durch die Herausgabe monatlicher Updates auf neue Bedrohungen.