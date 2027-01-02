---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5a953794bd2d8996efe0ac57fbb9822130409a2d7fed8c8d51dbc2e424e706f5
title: Beheben von WDC-Problemen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/trouble_WDC_server.md
canonical_url: https://help.tableau.com/current/server/de-de/trouble_WDC_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b19c56a5d43af2e6e0f7265992499eff359196cd0c36a654b5d61c9787e4c4fd
description: Troubleshoot Web Data Connector (WDC) problems on Tableau Server.
---
[Zum Hauptinhalt springen](#main-content)

# Beheben von WDC-Problemen

Webdaten-Connectors (WDCs) sind Webseiten, mit denen Sie eine über HTTP zugängliche Datenverbindung für Datenquellen herstellen können, für die es in Tableau noch keinen Connector gibt. In diesem Thema werden potenzielle Probleme behandelt, die bei WDCs auftreten können.

## WDC-Extraktaktualisierung fehlgeschlagen mit Fehler 'Renderprozess beendet – Renderprozess abgestürzt (Exitcode=-2147483645)'

Es wird empfohlen, ein Konto "Als Dienst ausführen" zu verwenden, das sich nicht in einer Administratorgruppe für den Computer befindet, auf dem Tableau Server ausgeführt wird. Dies ist aus Sicherheitsgründen eine bewährte Praxis, kann sich aber auch auf Verbindungsprobleme mit Datenquellen und WDCs auswirken. Das besondere Problem mit WDC-Extrakt-Aktualisierungsfehlern ist eine Art von Verbindungsproblem, das auftreten kann, wenn Ihr Dienstkonto "Ausführen als" Mitglied einer Administratorengruppe auf dem Tableau Server-Computer ist. Um dieses Problem zu beheben, aktualisieren Sie das Dienstkonto "Ausführen als", sodass es keine Administratorrechte auf dem Computer hat.

Weitere Informationen zu diesem Problem finden Sie in der [Tableau Knowledge Base](https://kb.tableau.com/articles/Issue/wdc-extract-refresh-failed-with-error-render-process-terminated-render-process-crashed-exit-code-2147483645?lang=de-de).

Informationen zu bewährten Methoden beim Erstellen oder Aktualisieren des Dienstkontos vom Typ "Ausführen als" finden Sie unter [Erstellen des Kontos "Als Dienst ausführen"](https://help.tableau.com/current/server/de-de/runas_acct.htm#best).