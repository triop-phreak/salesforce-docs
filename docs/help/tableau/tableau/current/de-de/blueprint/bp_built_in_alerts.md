---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a9d8f77a46a387e1fadb370247c7250f47f2b87d58a027c3a549f22794d74b79
title: Benachrichtigungen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/blueprint/bp_built_in_alerts.md
canonical_url: https://help.tableau.com/current/blueprint/de-de/bp_built_in_alerts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1bfc47870eedbcabfba785e539e5ee69e7603c19453fd1617650a7f3e997869f
description: Blueprint overview of built-in Tableau Server and Cloud alerts for process and service health.
---
[Zum Hauptinhalt springen](#main-content)

# Benachrichtigungen

> [!TIP]
> 
> Dieser Inhalt ist Teil von Tableau Blueprint – einem Framework, mit dem Sie genauer unter die Lupe nehmen können, wie Ihr Unternehmen Daten nutzt, um mehr Nutzen daraus zu ziehen. Starten Sie zunächst mit unserer [Einschätzung](https://www.tableau.com/de-de/learn/webinars/tableaus-blueprint-self-assessment).

## Tableau Server

Wenn Tableau Server-Prozesse ausfallen, wird der Status der Anwendung herabgesetzt oder eventuell sogar als fehlgeschlagen eingestuft, je nachdem, welcher Prozess ausfällt. Bei der Installation und Konfiguration ([Windows](https://help.tableau.com/current/server/de-de/install_config_top.htm) | [Linux](https://help.tableau.com/current/server-linux/de-de/install_config_top.htm)) wird Tableau Server [mit einem SMTP-E-Mail-Server konfiguriert](https://help.tableau.com/current/server/de-de/config_smtp.htm), damit über einen speziellen E-Mail-Verteiler [über Systemwarnungen und -fehler](https://help.tableau.com/current/server/de-de/email.htm) informiert werden kann. Wenn die Systemwarnungen aktiviert sind, werden Sie per E-Mail über Ereignisse zu Verfügbarkeit, Ausfall und Failover von Prozessen und über fehlenden Festplattenspeicherplatz benachrichtigt. Im Folgenden sind die empfohlenen Einstellungen aufgeführt.

![Ein Dialog zum Konfigurieren von E-Mail-Benachrichtigungen zu Serverereignissen.](/tableau/current/de-de/blueprint/de-de/Img/bp_built_in_alerts.png)

BEST-PRACTICE-EMPFEHLUNG:

Aktivieren Sie die Überwachung des Systemzustands in Tableau Services Manager für Ereignisse zu Verfügbarkeit, Ausfall und Failover, für Lizenzberichte und den Festplattenspeicherplatz. Verwenden Sie für die Benachrichtigungen die E-Mail-Verteilergruppe der Administratoren anstelle der E-Mail-Adressen der einzelnen Mitarbeiter. Wenn Sie das [Resource Monitoring Tool](https://help.tableau.com/current/server/de-de/rmt-intro.htm) nutzen, müssen die Schwellenwerte synchronisiert sein.

## Tableau Cloud

Tableau Cloud-Site-Administratoren sollten Aktualisierungen für [Salesforce Trust](https://status.salesforce.com/products/tableau) abonnieren, um E-Mail- oder SMS-Benachrichtigungen zu erhalten, wenn Tableau einen Vorfall erstellt, aktualisiert oder behebt. Sie können auf der [Salesforce Trust](https://status.salesforce.com/products/tableau)\-Seite jederzeit den Systemstatus einsehen.

Für fehlerhafte Extraktaktualisierungen sollte der Tableau Cloud-Site-Administrator festlegen, dass von Tableau Cloud eine E-Mail an den Inhaber der jeweiligen Datenquelle gesendet wird, wenn deren geplante Extraktaktualisierung nicht ausgeführt werden konnte. Der Datenquelleninhaber kann sich dann in seinen Kontoeinstellungen individuell abmelden. Weitere Informationen finden Sie unter [Benachrichtigung von Inhabern, wenn die Extraktaktualisierung fehlschlägt](https://help.tableau.com/current/online/de-de/to_refresh_enable_emails.htm). Bei Datenquellen, die über Tableau Bridge aktualisiert werden, können Benachrichtigung anders lauten. Weitere Informationen finden Sie unter [Verwalten von E-Mail-Benachrichtigungen für Bridge](https://help.tableau.com/current/online/de-de/to_bridge_alerts.htm).