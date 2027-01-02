---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 29eba663d4004cfc25e94d03a9b6f340c7ea30b36a2fb33d20f97071fac9f2cc
title: Die Datenquelle „Groups“ (Gruppen)
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/adminview_insights_groups.md
canonical_url: https://help.tableau.com/current/online/de-de/adminview_insights_groups.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f2abe1db59cb3f060729950dc8232779a548410fab8e60a71be20c646fe257c9
description: Build custom views from the Groups data source to analyze group membership on your site.
---
[Zum Hauptinhalt springen](#main-content)

# Die Datenquelle „Groups“ (Gruppen)

Die Datenquelle „Gruppen“ gibt die Gruppenmitgliedschaft von Benutzern auf der Site an. Für jede eindeutige Kombination von Gruppe-und-Benutzer-Paar gibt es eine Datenzeile. Gruppen, die keine Mitglieder haben, und Benutzer, die in keiner Gruppe Mitglied sind, werden als Datenzeile mit Null-Werten (in Form von „NULL“) aufgeführt.

## Erstellen von benutzerdefinierten Ansichten

Wenn Sie ein Site-Admin oder ein Benutzer sind, der über Zugriff auf das Projekt „Erkenntnisse für Admins“ verfügt, können Sie direkt von Tableau Cloud aus per Webdokumenterstellung oder über Tableau Desktop auf die „Erkenntnisse für Admins“-Datenquellen zugreifen, um benutzerdefinierte Ansichten zu erstellen. Weitere Informationen darüber, wie Verbindungen zu „Erkenntnisse für Admins“-Datenquellen hergestellt werden, finden Sie unter [Verwenden von „Erkenntnisse für Admins“ für das Erstellen benutzerdefinierter Ansichten](https://help.tableau.com/current/online/de-de/adminview_insights.htm).

### Beispiel: Welche Benutzer befinden sich in einer bestimmten Gruppe?

Gehen Sie wie folgt vor, um eine Ansicht zu erstellen, die die Benutzer in einer Gruppe anzeigt.

1. Stellen Sie eine Verbindung zu der Datenquelle „Groups“ (Gruppen) her.
2. Ziehen Sie Group Name (Gruppenname) aus dem Bereich Daten in den Container Zeilen.
3. (Optional) Wählen Sie in der Ansicht die Gruppen aus, die Sie erkunden möchten, und wählen Sie dann Nur beibehalten aus.
4. Ziehen Sie User Email (Benutzer-E-Mail) aus dem Bereich Daten in den Container Zeilen und legen Sie es rechts neben dem Feld Group Name (Gruppenname) ab.

## Machen Sie mehr aus Ihren Daten

Mit Tableau Prep können Sie „Groups“ (Gruppen) mit anderen „Erkenntnisse für Admins“-Datenquellen über die folgenden Felder zusammenführen, um mehr Einblicke in Ihre Site zu erhalten. Wenn Sie Daten von mehreren Tableau Cloud-Sites analysieren, müssen Sie auch per „Site LUID = Site LUID“ verknüpfen.

- Verknüpfen Sie „Groups“ mit „TS Users“ per „User LUID = User LUID“.

Weitere Informationen finden Sie unter [Aggregieren, Verknüpfen oder Vereinigen von Daten](https://help.tableau.com/current/prep/de-de/prep_combine.htm) in der Tableau Prep-Hilfe.

## Datenschema

In der folgenden Tabelle sind die in der Datenquelle „Groups“ enthaltenen Felder aufgeführt. Jede Datenzeile gehört zu einer eindeutigen Kombination aus Gruppe-und-Benutzer-Paar.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>Ordner</th><th>Feldname</th><th>Typ</th><th>Beschreibung</th></tr><tr><td rowspan="4">Group</td><td>Group Is Licensed On Site</td><td>Boolesch</td><td>Gibt an, ob „Lizenz beim Anmelden erteilen“ aktiviert ist oder nicht.</td></tr><tr><td>Group LUID</td><td>Zeichenfolge</td><td>Die LUID der Gruppe, die mit dem Benutzer verknüpft ist. Ist vor allem nützlich, um in der REST&nbsp;API auf eine Gruppe zu verweisen.</td></tr><tr><td>Group Minimum Site Role</td><td>Zeichenfolge</td><td>Die Site-Mindestrolle, die mit der Gruppe verknüpft ist. Ist NULL, wenn „Lizenz beim Anmelden erteilen“ nicht aktiviert ist.</td></tr><tr><td>Group Name</td><td>Zeichenfolge</td><td>Name der Gruppe</td></tr><tr><td rowspan="2">Site</td><td>Site LUID</td><td>Zeichenfolge</td><td>Die LUID der Site, die mit dem Benutzer verknüpft ist. Ist vor allem nützlich, um in der REST&nbsp;API auf eine Site zu verweisen.</td></tr><tr><td>Site Name</td><td>Zeichenfolge</td><td>Der Name der Site, die mit dem Benutzer verknüpft ist.</td></tr><tr><td rowspan="2">User</td><td>User Email</td><td>Zeichenfolge</td><td><p>Die E-Mail-Adresse, die mit dem Konto des Benutzers verknüpft ist.</p></td></tr><tr><td>User LUID</td><td>Zeichenfolge</td><td>Die LUID des Benutzers. Ist vor allem nützlich, um in der REST&nbsp;API auf Benutzer zu verweisen.</td></tr><tr><td rowspan="3">–</td><td>Admin Insights Published At</td><td>Datum/Uhrzeit</td><td>Datum und Uhrzeit (in UTC) der letzten Veröffentlichung der „Erkenntnisse für Admins“-Datenquelle</td></tr><tr><td>Count of Distinct Groups</td><td>Zahl</td><td>Die Anzahl der einzelnen Gruppen in der Site</td></tr><tr><td>Count of Distinct Users</td><td>Zahl</td><td>Die Anzahl der einzelnen Benutzer in der Site</td></tr></tbody></table>