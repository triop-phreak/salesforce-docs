---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 412eaa1e2f5469a6678f9d4a7afbe30dc45a7d6160da39eb1aa5d596c450cbcf
title: Beheben von WDC-Problemen
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server/trouble_WDC_server.md
canonical_url: https://help.tableau.com/v0.0/server/de-de/trouble_WDC_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8f700c9d976b687e0637738908025f42112d733414e1f51c4076501affbc531c
description: Troubleshoot Web Data Connector (WDC) problems on Tableau Server.
---
[Zum Hauptinhalt springen](#main-content)

# Beheben von WDC-Problemen

Webdaten-Connectors (WDCs) sind Webseiten, mit denen Sie eine über HTTP zugängliche Datenverbindung für Datenquellen herstellen können, für die es in Tableau noch keinen Connector gibt. In diesem Thema werden potenzielle Probleme behandelt, die bei WDCs auftreten können.

## WDC-Extraktaktualisierung fehlgeschlagen mit Fehler 'Renderprozess beendet – Renderprozess abgestürzt (Exitcode=-2147483645)'

Es wird empfohlen, ein Konto "Als Dienst ausführen" zu verwenden, das sich nicht in einer Administratorgruppe für den Computer befindet, auf dem Tableau Server ausgeführt wird. Dies ist aus Sicherheitsgründen eine bewährte Praxis, kann sich aber auch auf Verbindungsprobleme mit Datenquellen und WDCs auswirken. Das besondere Problem mit WDC-Extrakt-Aktualisierungsfehlern ist eine Art von Verbindungsproblem, das auftreten kann, wenn Ihr Dienstkonto "Ausführen als" Mitglied einer Administratorengruppe auf dem Tableau Server-Computer ist. Um dieses Problem zu beheben, aktualisieren Sie das Dienstkonto "Ausführen als", sodass es keine Administratorrechte auf dem Computer hat.

Weitere Informationen zu diesem Problem finden Sie in der [Tableau Knowledge Base](https://kb.tableau.com/articles/Issue/wdc-extract-refresh-failed-with-error-render-process-terminated-render-process-crashed-exit-code-2147483645?lang=de-de).

Informationen zu bewährten Methoden beim Erstellen oder Aktualisieren des Dienstkontos vom Typ "Ausführen als" finden Sie unter [Erstellen des Kontos "Als Dienst ausführen"](https://help.tableau.com/v0.0/server/de-de/runas_acct.htm#best).