---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dd2d8f52c4671e27e945649033539e9f29d154b1712bddba8d220b0c15d75c0d
title: Berechtigungsfunktionen und Vorlagen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/permissions_capabilities.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/permissions_capabilities.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 319a04739022c60c061081ad3f1ffc162a79631f8bf2ff103e94db89082e9df9
description: Understand permission capabilities and templates for assigning content access.
---
[Zum Hauptinhalt springen](#main-content)

# Berechtigungsfunktionen und Vorlagen

Berechtigungen bestehen aus Funktionen oder der Fähigkeit, eine bestimmte Aktion für einen Inhalt auszuführen, beispielsweise Anzeigen, Filtern, Herunterladen oder Löschen. Jede Zeile im Bereich "Berechtigungsregeln" des Dialogfelds ist eine _Berechtigungsregel_. Berechtigungsregeln sind die Einstellung für jede Funktion ("Zulässig", "Verweigert" oder "Keine Angabe") für die Gruppe oder den Benutzer in dieser Zeile. Berechtigungsregeln verfügen über _Vorlagen_, die das schnelle Zuweisen von Funktionen erleichtern. Berechtigungsregeln können auch kopiert und eingefügt werden.

**Hinweis**: Im Berechtigungsdialogfeld für Projekte gibt es Registerkarten für jeden Inhaltstyp: Projekte, Arbeitsmappen, Datenquellen usw. Wenn eine Berechtigungsregel hinzugefügt wird, lautet die Standardeinstellung für alle Funktionen für alle Inhaltstypen „Keine Angabe“. Um Funktionen für jeden Inhaltstyp zuzulassen oder zu verweigern, müssen Sie nacheinander jede Registerkarte des Berechtigungsdialogs öffnen. Dadurch wird das Muster für alle Inhalte dieses Typs im Projekt festgelegt (z. B. alle Arbeitsmappen). Im Berechtigungsdialogfeld für einen bestimmten Inhalt gibt es keine Registerkarten, und die Berechtigungsregeln gelten nur für diesen Inhalt.

## Vorlagen

Mit Vorlagen werden Funktionssätze gruppiert, die oft basierend auf den allgemeinen Benutzerszenarien Ansicht, Untersuchen, Veröffentlichen und Verwalten zugewiesen werden. Beim Zuweisen einer Vorlage werden die darin enthaltenen Funktionen auf Zulässig eingestellt, der Rest bleibt weiter auf Keine Angabe festgelegt. Die Vorlagen sind kumulativ, sodass die Vorlage "Untersuchen" alles aus der Vorlage "Ansicht" sowie zusätzliche Funktionen enthält. Alle Inhalte haben auch eine Vorlage für **Keine** (legt alle Funktionen auf "Keine Angabe" fest) und **Verweigert** (legt alle Funktionen auf "Verweigert" fest).

Vorlagen sind als Ausgangspunkt gedacht und können nach dem Anwenden angepasst werden. Funktionen können auch ohne die Verwendung einer Vorlage gewährt oder verweigert werden. In beiden Fällen wird in der Vorlagenspalte dann Benutzerdefiniert angezeigt.

## Kopieren und Einfügen von Berechtigungen

Wenn eine Berechtigungsregel vorliegt, die mehreren Gruppen oder Benutzern zugewiesen werden muss, können Sie Inhalte von einer Regel in eine andere kopieren und einfügen. Es ist nicht möglich, Inhalte aus einer Regel zu kopieren oder in eine Regel einzufügen, die den Status "Projektleiter" umfasst.

1. Öffnen Sie das Aktionsmenü für die vorhandene Regel, aus der Sie Inhalte kopieren möchten, und wählen Sie Berechtigungen kopieren aus. Dies ist nur verfügbar, wenn sich die Regel nicht im Bearbeitungsmodus befindet.
2. Wählen Sie eine vorhandene Regel aus, die Sie einfügen möchten. Sie können auch eine neue Regel erstellen, indem Sie auf Gruppen-/Benutzerregel hinzufügen klicken und eine Gruppe oder einen Benutzer auswählen.
3. Öffnen Sie das Aktionsmenü, und wählen Sie dann Berechtigungen einfügen aus.

## Effektive Berechtigungen

Nur weil einem Benutzer in einer bestimmten Regel eine Funktion gewährt wurde, bedeutet dies nicht, dass er diese Aktion ausführen kann. Es gibt Beschränkungen für Site-Rollen, die festlegen, was ein Benutzer tun kann (siehe [Berechtigungen, Site-spezifische Rollen und Lizenzen](https://help.tableau.com/current/server-linux/de-de/permission_license_siterole.htm)). Möglicherweise müssen mehrere Berechtigungsregeln berücksichtigt werden, um die endgültigen Berechtigungen eines Benutzers zu ermitteln (siehe [Effektive Berechtigungen](https://help.tableau.com/current/server-linux/de-de/permission_effective.htm)).

## Funktionen

Jeder Inhaltstyp bietet spezifische Funktionen:

### Projekte

Projekte verfügen nur über zwei Funktionen und zwei Vorlagen. Weitere Informationen zu Projektleitern und deren Zuweisung finden Sie unter [Projektverwaltung](https://help.tableau.com/current/server-linux/de-de/permissions_projects.htm#projectpermissions).

#### Vorlage "Ansicht"

![Ansichtensymbol.](/tableau/current/de-de/server-linux/de-de/Img/perms_view_icon.png)**Ansicht** ermöglicht es einem Benutzer, das Projekt zu sehen. Wenn einem Benutzer die Ansichtsfunktion nicht erteilt wurde, ist das Projekt für ihn nicht sichtbar. Wenn einem Benutzer die Ansichtsfunktion für ein Projekt erteilt wird, bedeutet dies nicht, dass er sämtliche Projektinhalte anzeigen kann, sondern lediglich das Projekt an sich.

#### Vorlage "Veröffentlichen"

![Symbol „Speichern“.](/tableau/current/de-de/server-linux/de-de/Img/perms_save_icon.png)**Veröffentlichen** ermöglicht es einem Benutzer, Inhalte in dem Projekt von Tableau Desktop oder Tableau Prep Builder zu veröffentlichen. Die Veröffentlichungsfunktion ist auch erforderlich, um Inhalte in das Projekt zu verschieben oder Inhalte aus der Webdokumenterstellung im Projekt zu speichern.

### Arbeitsmappen

#### Vorlage "Ansicht"

![Ansichtensymbol.](/tableau/current/de-de/server-linux/de-de/Img/perms_view_icon.png)**Ansicht** ermöglicht es einem Benutzer, die Arbeitsmappe oder Ansicht zu sehen. Wenn einem Benutzer die Ansichtsfunktion nicht erteilt wurde, ist die Arbeitsmappe für ihn nicht sichtbar.

![Filtersymbol.](/tableau/current/de-de/server-linux/de-de/Img/perms_filter_icon.png)**Filter** ermöglicht es einem Benutzer, mit in der Ansicht enthaltenen Filtern zu interagieren, einschließlich Filtern vom Typ "Nur beibehalten" und "Ausschließen". Benutzer, denen diese Funktion fehlt, sehen keine Filtersteuerelemente in der Ansicht.

![Symbol „Kommentare anzeigen“.](/tableau/current/de-de/server-linux/de-de/Img/perms_viewcomments_icon.png)**Kommentare anzeigen** ermöglicht es einem Benutzer, die mit den Ansichten verknüpften Kommentare in einer Arbeitsmappe anzuzeigen.

![Symbol „Kommentare hinzufügen“.](/tableau/current/de-de/server-linux/de-de/Img/perms_addcomments_icon.png)**Kommentare hinzufügen** ermöglicht es einem Benutzer, Ansichten in einer Arbeitsmappe Kommentare hinzuzufügen.

![Symbol „Vollständige Daten herunterladen“.](/tableau/current/de-de/server-linux/de-de/Img/perms_downloadimage_icon.png)**Bild/PDF herunterladen** ermöglicht es einem Benutzer, jede Ansicht als PNG, PDF oder PowerPoint herunterzuladen.

![Symbol „Summendaten herunterladen“.](/tableau/current/de-de/server-linux/de-de/Img/perms_downloadsumdata_icon.png)**Zusammenfassungsdaten herunterladen** ermöglicht es einem Benutzer, die aggregierten Daten in einer Ansicht oder in den von ihm ausgewählten Markierungen anzuzeigen und diese Daten (als CSV) herunterzuladen.

#### Vorlage "Untersuchen"

![Symbol „Angepasste Ansicht freigeben“.](/tableau/current/de-de/server-linux/de-de/Img/perms_sharecustomized_icon.png)**Angepasste Ansicht freigeben** ermöglicht es Benutzern, ihre benutzerdefinierten Ansichten der Liste der "Anderen Ansichten" hinzuzufügen, die in einer Arbeitsmappe sichtbar sind.

- Wenn diese Funktion nicht zur Verfügung steht, sehen Benutzer die Option "Für andere sichtbar machen" nicht beim Erstellen einer benutzerdefinierten Ansicht. Weitere Informationen finden Sie unter [Verwenden von benutzerdefinierten Ansichten](https://help.tableau.com/current/pro/desktop/de-de/customview.htm). Diese Funktion hat keine Auswirkungen auf die Möglichkeit, eine benutzerdefinierte Ansicht mit dem Freigabedialogfeld oder durch Kopieren des Links freizugeben.

![Symbol „Vollständige Daten herunterladen“.](/tableau/current/de-de/server-linux/de-de/Img/perms_downloadfulldata_icon.png)**Vollständige Daten herunterladen** ermöglicht es einem Benutzer, die zugrunde liegenden Daten in einer Ansicht oder in den von ihm ausgewählten Markierungen anzuzeigen und diese Daten (als CSV) herunterzuladen.

- Das Herunterladen vollständiger Daten ist nicht dasselbe wie eine vollständige Datenabfrage, die von APIs im Namen des Benutzers verwendet wird.

![Symbol „Webbearbeitung“.](/tableau/current/de-de/server-linux/de-de/Img/perms_webedit_icon.png)**Webbearbeitung** ermöglicht es einem Benutzer, die Ansicht in einer browserbasierten Erstellungsumgebung zu bearbeiten.

- Zum Erstellen neuer Inhalte im Browser oder zum Speichern von Ansichten über die Webbearbeitungsoberfläche ist eine bestimmte Kombination von Funktionen erforderlich. Weitere Informationen finden Sie unter [Webbearbeitung und Webdokumentenerstellung](https://help.tableau.com/current/server-linux/de-de/permissions.htm#webauthor).
- Das Feature für die Webbearbeitung muss auch für die gesamte Site aktiviert sein, da Benutzer mit dieser Berechtigung sonst keine Webbearbeitung durchführen können. Weitere Informationen finden Sie unter [Festlegen des Zugriffs für die Webdokumenterstellung einer Site](https://help.tableau.com/current/server/de-de/web_author_enable.htm).

![](/tableau/current/de-de/server-linux/de-de/Img/perms_explain_data_icon.png)**"Erklär die Daten" ausführen** ermöglicht es einem Benutzer, die Funktion "Erklär die Daten" an Markierungen im Bearbeitungs- und Anzeigemodus auszuführen.

- Damit „Erklär die Daten“ als Option angezeigt werden kann, wenn ein Benutzer eine Markierung in einer Arbeitsmappe auswählt, muss das Feature auch als Site-Einstellung aktiviert sein. Um "Erklär die Daten" im Anzeigemodus verfügbar zu machen, muss die Funktion auch vom Autor innerhalb einer Arbeitsmappe in den "Erklär die Daten"-Einstellungen zugelassen werden. Weitere Informationen finden Sie unter [Kontrollieren des Zugriffs auf "Erklär die Daten"](https://help.tableau.com/current/pro/desktop/de-de/explain_data_control_access.htm).

![Vollständige Datenabfrage](/tableau/current/de-de/server-linux/de-de/Img/perms_full_data_query.png) **Vollständige Datenabfrage** ermöglicht es einer API oder einem Agenten, auf die zugrunde liegenden Daten in einer Arbeitsmappendatenquelle zuzugreifen.

- Vollständige Datenabfrage (Full Data Query, FDQ) ist nicht dasselbe wie „Vollständige Daten herunterladen“. FDQ ist eine Pass-Through-Berechtigungsfunktion, die in Verbindung mit API-Zugriff oder AI Access einer API oder einem Agenten ermöglicht, die Daten der Arbeitsmappe im Namen des Benutzers abzufragen.
- FDQ gewährleistet, dass Benutzerfilter nur dann erzwungen werden, wenn sie als Datenquellenfilter und nicht als Filter auf Arbeitsmappen- oder Blattebene definiert sind. Bei Verwendung von Benutzerfiltern für die Sicherheit auf Zeilenebene müssen diese Filter auf Datenquellenebene festgelegt werden.
- Für die Interaktion des VizQL-Datendienstes mit den Daten der Arbeitsmappe sind sowohl FDQ- als auch API-Zugriffsberechtigungen erforderlich.
- Wenn FDQ nicht zulässig ist, hat Tableau Agent in Dashboards nur Zugriff auf Zusammenfassungsdaten und daher nur eingeschränkte Möglichkeiten, tiefere Erkenntnisse und Analysen zu gewinnen. Für die volle Funktionalität von Tableau Agent ist FDQ erforderlich.

#### Vorlage "Veröffentlichen"

![Symbol „Arbeitsmappe herunterladen und speichern als“.](/tableau/current/de-de/server-linux/de-de/Img/perms_downloadwkbksaveas_icon.png)**Arbeitsmappe herunterladen/Kopie speichern** ermöglicht es einem Benutzer, eine Arbeitsmappenpaket (als TWBX) herunterzuladen. Ermöglicht es einem Benutzer, eine Kopie aus der Webbearbeitungsoberfläche als neue Arbeitsmappe zu speichern (zu veröffentlichen).

![Symbol „Speichern“.](/tableau/current/de-de/server-linux/de-de/Img/perms_save_icon.png)Mit **Überschreiben** kann ein Benutzer den Inhalt oder das Asset auf dem Server überschreiben (speichern).

- Wenn dies zulässig ist, kann der Benutzer eine Arbeitsmappe, eine Datenquelle oder ein Schema erneut veröffentlichen oder eine Arbeitsmappe oder ein Schema in der Webdokumenterstellung speichern, wodurch er der Besitzer wird und Zugriff auf alle Berechtigungen erhält. Nach diesem Eigentümerwechsel wird der Zugriff des ursprünglichen Eigentümers auf die Arbeitsmappe wie bei jedem anderen Benutzer durch seine Berechtigungen bestimmt.

![Symbol für den API-Zugriff.](/tableau/current/de-de/server-linux/de-de/Img/perms_api_access_icon.png)**API-Zugriff** ermöglicht es einem Benutzer, die Datenquelle der Arbeitsmappe mit dem VizQL-Datendienst abzufragen. Weitere Informationen finden Sie unter [VizQL-Datendienst](https://help.tableau.com/current/api/vizql-data-service/de-de/index.html).

![](/tableau/current/de-de/server-linux/de-de/Img/perms_ai_access.png)**AI Access** ermöglicht Benutzern die Verwendung von Tableau Agent in Dashboards, einschließlich der Dashboard-Übersicht, der Dashboard-Erkenntnisse und der Fragen und Antworten zu Dashboards.

- Gewähren Sie außerdem vollständige Datenabfrage, damit das KI-Tool auf mehr als nur die Zusammenfassungsdaten in den Visualisierungen zugreifen kann.

![](/tableau/current/de-de/server-linux/de-de/Img/perms_metrics_icon.png)**Metriken erstellen/aktualisieren** ermöglicht es einem Benutzer, Metriken für die Ansichten in einer Arbeitsmappe zu erstellen und Metriken, die ein Benutzer aus diesen Ansichten erstellt, zu aktualisieren. Das alte Metrikfeature wurde im Februar 2024 für Tableau Cloud und in Tableau Server in der Version 2024.2 eingestellt. Weitere Informationen finden Sie unter [Erstellen von Metriken und Fehlerbehebung bei Metriken (veraltet)](https://help.tableau.com/current/online/de-de/metrics_create.htm).

#### Vorlage "Verwalten"

![Symbol „Verschieben“.](/tableau/current/de-de/server-linux/de-de/Img/perms_move_icon.png)**Verschieben** ermöglicht es einem Benutzer, Arbeitsmappen zwischen Projekten zu verschieben. Weitere Informationen finden Sie unter [Inhalt verschieben](https://help.tableau.com/current/server-linux/de-de/permissions.htm#MoveContent).

![Symbol „Löschen“.](/tableau/current/de-de/server-linux/de-de/Img/perms_delete_icon.png)**Löschen** ermöglicht es einem Benutzer, die Arbeitsmappe zu löschen.

![Symbol „Berechtigungen festlegen“.](/tableau/current/de-de/server-linux/de-de/Img/perms_setperms_icon.png)**Berechtigungen festlegen** ermöglicht es einem Benutzer, Berechtigungsregeln für die Arbeitsmappe zu erstellen.

![Symbol für die Berechtigungsfunktion zur Extraktaktualisierung](/tableau/current/de-de/server-linux/de-de/Img/perms_extract_refresh.jpg)**Extrakte aktualisieren** ermöglicht es einem Benutzer, eine Extraktaktualisierung für diese Arbeitsmappe auszulösen.

### Ansichten

In einer Arbeitsmappe, die sich nicht in einem gesperrten Projekt befindet und die Blätter nicht als Registerkarten zur Navigation anzeigt, erben Ansichten (Blätter, Dashboards, Storys) die Arbeitsmappenberechtigungen bei der Veröffentlichung, aber alle Änderungen an Berechtigungsregeln müssen für einzelne Ansichten vorgenommen werden. Die Ansichtsfunktionen sind die gleichen wie bei Arbeitsmappen, mit Ausnahme von **Überschreiben**, **Arbeitsmappe herunterladen/Kopie speichern** und **Verschieben**. Diese sind nur auf Arbeitsmappenebene verfügbar.

Es empfiehlt sich, nach Möglichkeit Navigationsblattregisterkarten anzuzeigen, damit Ansichten weiterhin ihre Berechtigungen von der Arbeitsmappe erben.

### Datenquellen

#### Vorlage "Ansicht"

![Ansichtensymbol.](/tableau/current/de-de/server-linux/de-de/Img/perms_view_icon.png)**Ansicht** ermöglicht es einem Benutzer, die Datenquelle auf dem Server zu sehen.

![Verbindungssymbol.](/tableau/current/de-de/server-linux/de-de/Img/perms_connect_icon.png)**Verbinden** erlaubt dem Benutzer, eine Verbindung mit einer Datenquelle in Tableau Desktop, Tableau Prep Builder, "Frag die Daten" oder der Webbearbeitung herzustellen.

- Wenn ein Autor der Arbeitsmappe seine Anmeldeinformationen in eine veröffentlichte Datenquelle in einer veröffentlichten Arbeitsmappe einbindet, bettet er im Prinzip seine Funktion **Verbinden** ein. Daher können Benutzer die Daten in der Arbeitsmappe sehen, unabhängig von ihrer eigenen Funktion **Verbinden** für diese Datenquelle. Wenn der Autor der Arbeitsmappe seine Anmeldeinformationen nicht in die veröffentlichte Datenquelle einbindet, benötigt der Benutzer eine eigene Funktion vom Typ **Verbinden** mit der Datenquelle, um die Arbeitsmappe nutzen zu können. Weitere Informationen finden Sie unter [Datenzugriff für veröffentlichte Tableau-Datenquellen](https://help.tableau.com/current/server-linux/de-de/permissions.htm#PublishedData).
- Ein Benutzer muss über die Funktion zum **Verbinden** für eine Datenquelle verfügen, um "Frag die Daten" verwenden und "Frag die Daten"-Linsen erstellen zu können. Weitere Informationen finden Sie unter ["Frag die Daten" (Ask Data) für Datenquellen aktivieren](https://help.tableau.com/current/pro/desktop/de-de/ask_data_enable.htm#ensure-that-users-can-access-a-data-source).

#### Vorlage "Untersuchen"

![Symbol „Datenquelle herunterladen“](/tableau/current/de-de/server-linux/de-de/Img/perms_downloaddatasource_icon.png)**Datenquelle herunterladen** ermöglicht es einem Benutzer, die Datenquelle von dem Server herunterzuladen (als TDSX).

- Cube-Datenquellen wie jene für MSAS- oder Oracle Essbase-Verbindungen müssen lokal verwendet werden. Zum Herunterladen der veröffentlichten Datenquelle auf Tableau Desktop muss der Benutzer über die Funktion Herunterladen verfügen. Weitere Informationen finden Sie unter [Cube-Datenquellen](https://help.tableau.com/current/server-linux/de-de/datasource_cube.htm).

#### Vorlage "Veröffentlichen"

![Symbol „Speichern“.](/tableau/current/de-de/server-linux/de-de/Img/perms_save_icon.png)**Überschreiben** ermöglicht es einem Benutzer, eine Datenquelle auf dem Server zu veröffentlichen und die Datenquelle auf dem Server zu überschreiben.

![](/tableau/current/de-de/server-linux/de-de/Img/perms_api_access_icon.png)**API-Zugriff** ermöglicht einem Benutzer, die Datenquelle mit dem VizQL-Datendienst abzufragen. Weitere Informationen finden Sie unter [VizQL Data Service](https://help.tableau.com/current/api/vizql-data-service/de-de/index.html).

![Symbol „Metrikdefinitionen erstellen“](/tableau/current/de-de/server-linux/de-de/Img/perms_pulse_metric_icon.png) **Metrikdefinitionen erstellen** ermöglicht es einem Benutzer, die Verbindung zu einer Datenquelle herzustellen, um Tableau Pulse-Metrikdefinitionen zu erstellen. Weitere Informationen finden Sie unter [Erstellen von Metriken mit Tableau Pulse](https://help.tableau.com/current/online/de-de/pulse_create_metrics.htm).

#### Vorlage "Verwalten"

![Symbol „Löschen“.](/tableau/current/de-de/server-linux/de-de/Img/perms_delete_icon.png)**Löschen** ermöglicht es einem Benutzer, die Datenquelle zu löschen.

![Symbol „Berechtigungen festlegen“.](/tableau/current/de-de/server-linux/de-de/Img/perms_setperms_icon.png)**Berechtigungen festlegen** ermöglicht es einem Benutzer, Berechtigungsregeln für die Datenquelle zu erstellen und zu bearbeiten.

![Symbol für die Berechtigungsfunktion zur Extraktaktualisierung](/tableau/current/de-de/server-linux/de-de/Img/perms_extract_refresh.jpg)**Extrakte aktualisieren** ermöglicht es einem Benutzer, eine Extraktaktualisierung für die Datenquelle auszulösen.

### Andere Arten von Assets

<table class="table--plain" style="width: 100%;"><colgroup><col><col style="width: 22%;"><col style="width: 22%;"><col style="width: 22%;"><col style="width: 22%;"></colgroup><tbody><tr><td>&nbsp;</td><td>Vorlage "Ansicht"</td><td>Vorlage "Untersuchen"</td><td>Vorlage "Veröffentlichen"</td><td>Vorlage "Verwalten"</td></tr><tr><td>Schemata</td><td><img src="https://help.tableau.com/current/server-linux/de-de/Img/perms_view_icon.png" alt="Ansichtensymbol."><b>Ansicht</b> ermöglicht es einem Benutzer, das Schema zu sehen.</td><td><img src="https://help.tableau.com/current/server-linux/de-de/Img/perms_downloaddatasource_icon.png" alt="Symbol „Datenquelle herunterladen“"><b>Schema herunterladen</b> ermöglicht es einem Benutzer, das Schema herunterzuladen (als TFLX).</td><td><p><img src="https://help.tableau.com/current/server-linux/de-de/Img/perms_connect_icon.png" alt="Verbindungssymbol."><b>Ausführen</b> ermöglicht es einem Benutzer, das Schema auszuführen.</p><p><img src="https://help.tableau.com/current/server-linux/de-de/Img/perms_save_icon.png" alt="Symbol „Speichern“."><b>Überschreiben</b> ermöglicht es einem Benutzer, ein Schema zu veröffentlichen und das veröffentlichte Schema zu überschreiben.</p></td><td rowspan="7"><p><img src="https://help.tableau.com/current/server-linux/de-de/Img/perms_move_icon.png" alt="Symbol „Verschieben“."><b>Verschieben</b> ermöglicht es einem Benutzer, Assets zwischen Projekten zu verschieben. Weitere Informationen finden Sie unter <a href="https://help.tableau.com/current/server-linux/de-de/permissions.htm#MoveContent" class="xref">Inhalt verschieben</a>.</p><p><img src="https://help.tableau.com/current/server-linux/de-de/Img/perms_delete_icon.png" alt="Symbol „Löschen“."><b>Löschen</b> ermöglicht es einem Benutzer, das Asset zu löschen.</p><p><img src="https://help.tableau.com/current/server-linux/de-de/Img/perms_setperms_icon.png" alt="Symbol „Berechtigungen festlegen“."><b>Berechtigungen festlegen</b> ermöglicht es einem Benutzer, Berechtigungsregeln für das Asset zu erstellen.</p><p>&nbsp;</p></td></tr><tr><td>Datenrollen</td><td><img src="https://help.tableau.com/current/server-linux/de-de/Img/perms_view_icon.png" alt="Ansichtensymbol."><b>Ansicht</b> ermöglicht es einem Benutzer, Datenrollen anzuzeigen.</td><td>k. A.</td><td><img src="https://help.tableau.com/current/server-linux/de-de/Img/perms_save_icon.png" alt="Symbol „Speichern“."><b>Überschreiben</b> ermöglicht es einem Benutzer, Datenrollen zu veröffentlichen, veröffentlichte Datenrollen zu überschreiben und die Synonyme einer veröffentlichten Datenrolle zu bearbeiten.</td></tr><tr><td>Metriken (eingestellt)</td><td><img src="https://help.tableau.com/current/server-linux/de-de/Img/perms_view_icon.png" alt="Ansichtensymbol."><b>Ansicht</b> ermöglicht es einem Benutzer, Metriken anzuzeigen.</td><td>k. A.</td><td><img src="https://help.tableau.com/current/server-linux/de-de/Img/perms_save_icon.png" alt="Symbol „Speichern“."><b>Überschreiben</b> ermöglicht es einem Benutzer, <span>eine Metrik zu überschreiben und die Details einer Metrik zu bearbeiten</span>.<span> </span></td></tr><tr><td>"Frag die Daten"-Objektive</td><td><img src="https://help.tableau.com/current/server-linux/de-de/Img/perms_view_icon.png" alt="Ansichtensymbol."><b>Ansicht</b> ermöglicht es einem Benutzer, die Linse zu sehen.</td><td>k. A.</td><td><img src="https://help.tableau.com/current/server-linux/de-de/Img/perms_save_icon.png" alt="Symbol „Speichern“."><b>Überschreiben</b> ermöglicht es einem Benutzer, die Linse zu bearbeiten.</td></tr><tr><td>Virtuelle Verbindungen</td><td><img src="https://help.tableau.com/current/server-linux/de-de/Img/perms_view_icon.png" alt="Ansichtensymbol."><b>Ansicht</b> ermöglicht es einem Benutzer, die virtuelle Ansicht zu sehen. <p><img src="https://help.tableau.com/current/server-linux/de-de/Img/perms_connect_icon.png" alt="Verbindungssymbol."><b>Verbinden</b>* ermöglicht es einem Benutzer, eine virtuelle Verbindung zu Daten herzustellen.</p></td><td>k. A.</td><td><img src="https://help.tableau.com/current/server-linux/de-de/Img/perms_save_icon.png" alt="Symbol „Speichern“."><b>Überschreiben</b> ermöglicht es einem Benutzer, die virtuelle Verbindung zu bearbeiten.</td></tr><tr><td>Datenbanken</td><td><img src="https://help.tableau.com/current/server-linux/de-de/Img/perms_view_icon.png" alt="Ansichtensymbol."><b>Ansicht</b> ermöglicht es einem Benutzer, die Datenbank zu sehen.</td><td>k. A.</td><td><img src="https://help.tableau.com/current/server-linux/de-de/Img/perms_save_icon.png" alt="Symbol „Speichern“.">Mit <b>Überschreiben</b> kann ein Benutzer die Metadaten für die Datenbank bearbeiten.</td></tr><tr><td>Tabellen</td><td><img src="https://help.tableau.com/current/server-linux/de-de/Img/perms_view_icon.png" alt="Ansichtensymbol."><b>Ansicht</b> ermöglicht es einem Benutzer, die Tabelle zu sehen.</td><td>k. A.</td><td><img src="https://help.tableau.com/current/server-linux/de-de/Img/perms_save_icon.png" alt="Symbol „Speichern“.">Mit <b>Überschreiben</b> kann ein Benutzer die Metadaten für die Tabelle bearbeiten.</td></tr><tr><td>Sammlungen</td><td><img src="https://help.tableau.com/current/server-linux/de-de/Img/perms_view_icon.png" alt="Ansichtensymbol."><b>Ansicht</b> ermöglicht es einem Benutzer, Sammlungen anzuzeigen.</td><td>k. A.</td><td>k. A.</td><td>k. A.</td></tr></tbody></table>

\*In der Standardeinstellung verfügen virtuelle Verbindungen über eine Vorlage vom Typ "Benutzerdefiniert", die die Funktion "Anzeigen" auf "Zulässig" setzt, aber nicht die Funktion "Verbinden". Stellen Sie sicher, dass die Verbindungsfunktion auf "Zulässig" eingestellt ist, damit Benutzer eine Verbindung über die virtuelle Verbindung herstellen können.