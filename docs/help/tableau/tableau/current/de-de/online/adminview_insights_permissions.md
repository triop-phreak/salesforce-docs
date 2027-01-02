---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 06e2deff68f8751a9ac6b0fb0f3f4179acd68bb882a55df58f918b06410672e0
title: Die Datenquelle „Permissions“ (Berechtigungen)
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/adminview_insights_permissions.md
canonical_url: https://help.tableau.com/current/online/de-de/adminview_insights_permissions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7343987df00edcb31fac17bddd7fb35e3a2b63bf86580fdcb625f10b6ddb0da9
description: Build custom views from the Permissions data source to audit user and content access on your site.
---
[Zum Hauptinhalt springen](#main-content)

# Die Datenquelle „Permissions“ (Berechtigungen)

Die Datenquelle „Permissions“ (Berechtigungen) enthält die expliziten Berechtigungen für alle Benutzer und Inhalte auf der Site. Administratoren können die Datenquelle verwenden, um Lücken in der Berechtigungssicherheit zu identifizieren und sicherzustellen, dass nur die entsprechenden Benutzer auf Inhaltselemente zugreifen können.

**Hinweis:** Site-Rollen bestimmen die maximalen Funktionen, über die ein Benutzer verfügen kann. So können zum Beispiel Benutzer mit der Rolle „Viewer“ keine Webbearbeitung durchführen, selbst wenn sie in einer Benutzer- oder Gruppenregel zugelassen sind. Basierend auf der Reihenfolge, in der Berechtigungen ausgewertet werden, können Benutzer möglicherweise andere Funktionen als in der Datenquelle aufgeführt besitzen. Weitere Informationen finden Sie unter [Effektive Berechtigungen](https://help.tableau.com/current/online/de-de/permission_effective.htm).

## Erstellen von benutzerdefinierten Ansichten

Wenn Sie ein Site-Admin oder ein Benutzer sind, der über Zugriff auf das Projekt „Erkenntnisse für Admins“ verfügt, können Sie direkt von Tableau Cloud aus per Webdokumenterstellung oder über Tableau Desktop auf die „Erkenntnisse für Admins“-Datenquellen zugreifen, um benutzerdefinierte Ansichten zu erstellen. Weitere Informationen darüber, wie Verbindungen zu „Erkenntnisse für Admins“-Datenquellen hergestellt werden, finden Sie unter [Verwenden von „Erkenntnisse für Admins“ für das Erstellen benutzerdefinierter Ansichten](https://help.tableau.com/current/online/de-de/adminview_insights.htm).

### Beispiel: Welche Benutzer und Gruppen haben Zugriff auf Inhalte?

Führen Sie die folgenden Schritte aus, um eine Ansicht zu erstellen, die anzeigt, welche Benutzer und Gruppen über Zugriff auf Inhalte verfügen.

1. Stellen Sie eine Verbindung zu der Datenquelle „Permissions“ (Berechtigungen) her.
2. Ziehen Sie Item Type (Elementtyp), Item Name (Elementname), Item Parent Project Name (Name des übergeordneten Projekts des Elements) und Controlling Permissions Project Name (Name des Projekts, das Berechtigungen steuert) aus dem Bereich Daten zum Container Zeilen. Dadurch wird eine hierarchische Ansicht Ihrer Website-Inhalte erstellt und gezeigt, wie Berechtigungen ermittelt werden (z. B. ob Berechtigungen auf der Projektebene oder für einzelne Inhalte festgelegt werden).
3. Ziehen Sie Grantee Name (Name des Berechtigungsempfängers) und Grantee Type (Typ des Berechtigungsempfängers) aus dem Bereich Daten zum Container Zeilen. Durch das Hinzufügen dieser Dimensionen werden die Benutzer und Gruppen angezeigt, die Zugriff auf den Inhalt haben.
4. Ziehen Sie Capability Type (Funktionstyp) aus dem Bereich Daten zum Container Zeilen. Die Funktionen für Benutzer und Gruppen werden angezeigt.

## Gesperrte Projekte und übernommene Berechtigungen

Wenn ein Projekt gesperrt ist, übernehmen die darin enthaltenen Inhaltselemente ihre Berechtigungen von diesem Projekt. Zu diesen Elementen gehören Arbeitsmappen, Datenquellen und Prep-Schemas. Sie haben keine eigenen expliziten Berechtigungsregeln.

In der Datenquelle „Berechtigungen“ werden Inhaltselemente in einem gesperrten Projekt als einzelne Zeile angezeigt, wobei Name des Berechtigungsempfängers und Funktionstyp NULL sind. Die NULL-Werte bedeuten, dass das Element seine Berechtigungen von dem steuernden Projekt übernimmt, welches das Feld Controlling Permissions Project Name (Name des Projekts, das Berechtigungen steuert) angibt. Sie weisen nicht darauf hin, dass eine Lücke in den Daten vorliegt oder dass eine Zugriffsberechtigung fehlt.

Um die Berechtigungen zu ermitteln, die für ein Inhaltselement gelten, gehen Sie wie folgt vor:

1. Stellen Sie eine Verbindung zu der Datenquelle „Permissions“ (Berechtigungen) her.
2. Ziehen Sie aus dem Datenbereich die Felder Elementname, Elementtyp, Name des Projekts, das Berechtigungen steuert, Name des Berechtigungsempfängers und Funktionstyp in den Zeilen\-Container.
3. Ziehen Sie Elementtyp aus dem Datenbereich in den Filter\-Container, und wählen Sie ein Inhaltselement aus einem gesperrten Projekt aus. Das Element wird mit NULL-Werten in Name des Berechtigungsempfängers und Funktionstyp angezeigt.
4. Bearbeiten Sie den Filter Elementname, und filtern dann nach dem Projektnamen im Feld Name des Projekts, das Berechtigungen steuert. Die Ansicht zeigt die Berechtigungsempfänger und Funktionen an, die für das Inhaltselement gelten.

## Machen Sie mehr aus Ihren Daten

Mit Tableau Prep können Sie „Permissions“ (Berechtigungen) mit anderen „Erkenntnisse für Admins“-Datenquellen über die folgenden Felder verknüpfen, um mehr Einblicke in Ihre Site zu erhalten. Wenn Sie Daten von mehreren Tableau Cloud-Sites analysieren, müssen Sie auch per „Site LUID = Site LUID“ verknüpfen.

- Verknüpfen Sie „Site Content“ (Site-Inhalte) mit „Permissions“ (Berechtigungen) per „Item LUID = Item LUID“ (Left Join)
- Verknüpfen Sie „Permissions“ (Berechtigungen) mit „TS Users“ (TS-Benutzer) per „User LUID = User LUID“
- Verknüpfen Sie „Permissions“ (Berechtigungen) mit „Groups“ (Gruppen) per „Grantee LUID = Group LUID“ (Right Join)

> [!TIP]
> 
> **Tipp:** Um Analysen zu optimieren, löschen Sie die Gruppenregel "Alle Benutzer" oder bearbeiten Sie die Regel, um Berechtigungen zu entfernen.

Weitere Informationen finden Sie unter [Aggregieren, Verknüpfen oder Vereinigen von Daten](https://help.tableau.com/current/prep/de-de/prep_combine.htm) in der Tableau Prep-Hilfe.

## Datenschema

In der folgenden Tabelle sind die in der Datenquelle „Permissions“ (Berechtigungen) enthaltenen Felder aufgeführt. Jede Datenzeile entspricht einer Kombination aus Benutzer, Inhaltselement und Berechtigungsfunktion.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>Ordner</th><th>Feldname</th><th>Typ</th><th>Beschreibung</th></tr><tr><td rowspan="3">Capabilities</td><td>Capability Type</td><td>Zeichenfolge</td><td>Die Fähigkeit, eine bestimmte Aktion an dem Element ausführen zu können. Dazu gehören Anzeigen, Filtern, Herunterladen oder Löschen, wobei diese Möglichkeiten für den Typ von Element eindeutig sind. Dieser Wert ist für Inhaltselemente in einem gesperrten Projekt NULL.</td></tr><tr><td>Permissions Description</td><td>Zeichenfolge</td><td>Eine Beschreibung des Berechtigungswertes.</td></tr><tr><td>Permission Value</td><td>Zahl</td><td>Eine numerische Darstellung der expliziten Berechtigungen für ein Inhaltselement. Niedrigere Werte zeigen Vorrang an. Wenn Sie beispielsweise einer Gruppe (8) eine Berechtigung verweigern, wird dies dadurch aufgehoben, indem Sie einem Benutzer in der Gruppe (7) diese Berechtigung gewähren.</td></tr><tr><td rowspan="3">Grantees</td><td>Grantee LUID</td><td>Zeichenfolge</td><td>Die ID des Berechtigungsempfängers. Ist entweder die Benutzer-LUID oder die Gruppen-LUID. Wird hauptsächlich verwendet, um per REST&nbsp;API auf Inhalte zu verweisen.</td></tr><tr><td>Grantee Name</td><td>Zeichenfolge</td><td>Der Name des Berechtigungsempfängers. Ist entweder die Benutzer-E-Mail-Adresse oder der Gruppenname. Dieser Wert ist für Inhaltselemente in einem gesperrten Projekt NULL.</td></tr><tr><td>Grantee Type</td><td>Zeichenfolge</td><td>Der Typ des Berechtigungsempfängers. Ist entweder Benutzer oder Gruppe.</td></tr><tr><td rowspan="7">Items</td><td>Controlling Permissions Project Name</td><td>Zeichenfolge</td><td>Der Name des Projekts, das Berechtigungen für das verschachtelte Projekt steuert. Für Inhaltselemente in einem gesperrten Projekt gibt dieses Feld das Projekt an, von dem das Element seine Berechtigungen übernimmt. Weitere Informationen finden Sie in <a href="#locked-projects" class="xref">Gesperrte Projekte und übernommene Berechtigungen</a>.</td></tr><tr><td>Item Hyperlink</td><td>Zeichenfolge</td><td>Vollständige URL zu dem Element auf der Site. Ist nützlich zum Erstellen von Hyperlinks für ein Dashboard.</td></tr><tr><td>Item LUID</td><td>Zeichenfolge</td><td>Die LUID des Elements. Die LUID ist innerhalb jedes Elementtyps und Site eindeutig. Wird hauptsächlich verwendet, um per REST&nbsp;API auf Inhalte zu verweisen.</td></tr><tr><td>Item Name</td><td>Zeichenfolge</td><td>Der Anzeigename des Elements.</td></tr><tr><td>Item Parent Project Name</td><td>Zeichenfolge</td><td>Der Name des diesem Element übergeordneten Projekts.</td></tr><tr><td>Item Type</td><td>Zeichenfolge</td><td>Der Typ von Inhaltselement. Kann zum Beispiel eine Datenquelle, ein Prep-Schema, ein Projekt oder eine Arbeitsmappe sein.</td></tr><tr><td>Top Parent Project Name</td><td>Zeichenfolge</td><td>Der Name des obersten Projekts des Elements.</td></tr><tr><td rowspan="2">Site</td><td>Site LUID</td><td>Zeichenfolge</td><td>Die LUID der Tableau Cloud-Site. Wird hauptsächlich verwendet, um per REST&nbsp;API auf Inhalte zu verweisen.</td></tr><tr><td>Site Name</td><td>Zeichenfolge</td><td>Der Name der Tableau Cloud-Site.</td></tr><tr><td rowspan="5">–</td><td>Admin Insights Published At</td><td>Datum/Uhrzeit</td><td>Datum und Uhrzeit (in UTC) der letzten Veröffentlichung der „Erkenntnisse für Admins“-Datenquelle.</td></tr><tr><td>User Email</td><td>Zeichenfolge</td><td>Die E-Mail-Adresse des Benutzers mit expliziter Berechtigung.</td></tr><tr><td>User LUID</td><td>Zeichenfolge</td><td>Die LUID des Benutzers mit expliziter Berechtigung.</td></tr><tr><td>User Site Role</td><td>Zeichenfolge</td><td>Die Site-Rolle des Benutzers.</td></tr><tr><td>Has Permission?</td><td>Berechnetes Feld</td><td>Gibt an, ob der Berechtigungsempfänger auf ein Element zugreifen darf. Die Funktion „Site-Administrator“ wird hierbei nicht berücksichtigt. Site-Administratoren haben mehr Berechtigungen, als die Berechnung erfasst.</td></tr></tbody></table>