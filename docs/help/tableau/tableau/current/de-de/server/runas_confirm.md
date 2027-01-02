---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a577b42730526fbbf15c44def1a99c918c9c1141b889eca4707d78093f8c0373
title: Erforderliche Einstellungen für "Ausführen als"-Dienstkonto
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/runas_confirm.md
canonical_url: https://help.tableau.com/current/server/de-de/runas_confirm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f969d983c5bd9975ab381751daa7d848a38219d247200dd439170f9b0a4cbda7
description: Understand the required settings and permissions for the Run As service account.
---
[Zum Hauptinhalt springen](#main-content)

# Erforderliche Einstellungen für "Ausführen als"-Dienstkonto

Das Konto "Als Dienst ausführen" benötigt Berechtigungen zum Ändern von Dateien und Registrierungseinstellungen. Da das Konto "Als Dienst ausführen" außerdem als Sicherheitskontext für den Anwendungsmanager-Dienst von Tableau Server (tabsvc) verwendet wird, muss das Konto auch Rechte zum lokalen Anmelden und als Dienst erhalten.

Diese Berechtigungen werden automatisch festgelegt, wenn Sie das Konto "Als Dienst ausführen" in der Tableau Server-Konfiguration aktualisieren, wie im Thema [Ändern des „Ausführen als“-Dienstkontos](https://help.tableau.com/current/server/de-de/runas_acct.htm) beschrieben.

Wenn Sie das Konto "Als Dienst ausführen" geändert haben, wird empfohlen, die Berechtigungen für das vorherige Konto zu widerrufen. Siehe [Widerrufen von Berechtigungen des "Ausführen als"-Dienstkontos](https://help.tableau.com/current/server/de-de/runas_change.htm).

Das Konto, das Sie für das Dienstkonto "Ausführen als" verwenden, sollte nicht Mitglied des Kontos "Lokale Administratoren oder Domänenadministratoren" sein. Stattdessen wird empfohlen, für das Dienstkonto "Ausführen als" ein Domänenbenutzerkonto zu verwenden, das kein Administrator ist. Die Verwendung eines Domänenkontos, das nicht Mitglied dieser Administratorgruppen ist, gilt als eine bewährte Sicherheitsmethode und kann helfen zu vermeiden, dass auf bestimmte Datenquellen und Ordner zugegriffen wird. Informationen zu bewährten Methoden beim Erstellen eines Dienstkontos vom Typ "Ausführen als" finden Sie unter [Erstellen des Kontos "Als Dienst ausführen"](https://help.tableau.com/current/server/de-de/runas_acct.htm#best).

Wenn Sie kürzlich das Konto "Als Dienst ausführen" geändert haben oder Berechtigungsfehler erhalten, dann verwenden Sie diesen Abschnitt, um zu bestätigen, dass Tableau Server die Berechtigungsanforderungen erfüllt, die hier detailliert aufgeführt sind. Wenn Sie eine dezentrale Installation ausführen, müssen alle Berechtigungskonfigurationen für das Konto "Als Dienst ausführen" auf allen Knoten identisch sein.

**Hinweis:** Blenden Sie die durch das Tableau Server\-Installationsprogramm erstellten Dateien nicht aus.

## Andere Artikel in diesem Abschnitt