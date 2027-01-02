---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 615237c7b4eebc43a8d643deb11fdeaeaaf4e95ae5c49378433c239c4f520653
title: Erforderliche Einstellungen für "Ausführen als"-Dienstkonto
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server/runas_confirm.md
canonical_url: https://help.tableau.com/v0.0/server/de-de/runas_confirm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 65cdbd9dbc69f916ec0c6516f82ceb2cf614f97bc602e6c3a26a33d44052922b
description: Understand the required settings and permissions for the Run As service account.
---
[Zum Hauptinhalt springen](#main-content)

# Erforderliche Einstellungen für "Ausführen als"-Dienstkonto

Das Konto "Als Dienst ausführen" benötigt Berechtigungen zum Ändern von Dateien und Registrierungseinstellungen. Da das Konto "Als Dienst ausführen" außerdem als Sicherheitskontext für den Anwendungsmanager-Dienst von Tableau Server (tabsvc) verwendet wird, muss das Konto auch Rechte zum lokalen Anmelden und als Dienst erhalten.

Diese Berechtigungen werden automatisch festgelegt, wenn Sie das Konto "Als Dienst ausführen" in der Tableau Server-Konfiguration aktualisieren, wie im Thema [Ändern des „Ausführen als“-Dienstkontos](https://help.tableau.com/v0.0/server/de-de/runas_acct.htm) beschrieben.

Wenn Sie das Konto "Als Dienst ausführen" geändert haben, wird empfohlen, die Berechtigungen für das vorherige Konto zu widerrufen. Siehe [Widerrufen von Berechtigungen des "Ausführen als"-Dienstkontos](https://help.tableau.com/v0.0/server/de-de/runas_change.htm).

Das Konto, das Sie für das Dienstkonto "Ausführen als" verwenden, sollte nicht Mitglied des Kontos "Lokale Administratoren oder Domänenadministratoren" sein. Stattdessen wird empfohlen, für das Dienstkonto "Ausführen als" ein Domänenbenutzerkonto zu verwenden, das kein Administrator ist. Die Verwendung eines Domänenkontos, das nicht Mitglied dieser Administratorgruppen ist, gilt als eine bewährte Sicherheitsmethode und kann helfen zu vermeiden, dass auf bestimmte Datenquellen und Ordner zugegriffen wird. Informationen zu bewährten Methoden beim Erstellen eines Dienstkontos vom Typ "Ausführen als" finden Sie unter [Erstellen des Kontos "Als Dienst ausführen"](https://help.tableau.com/v0.0/server/de-de/runas_acct.htm#best).

Wenn Sie kürzlich das Konto "Als Dienst ausführen" geändert haben oder Berechtigungsfehler erhalten, dann verwenden Sie diesen Abschnitt, um zu bestätigen, dass Tableau Server die Berechtigungsanforderungen erfüllt, die hier detailliert aufgeführt sind. Wenn Sie eine dezentrale Installation ausführen, müssen alle Berechtigungskonfigurationen für das Konto "Als Dienst ausführen" auf allen Knoten identisch sein.

**Hinweis:** Blenden Sie die durch das Tableau Server\-Installationsprogramm erstellten Dateien nicht aus.

## Andere Artikel in diesem Abschnitt