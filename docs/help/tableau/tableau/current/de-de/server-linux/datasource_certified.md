---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 252264a479cb2239372333361f39fd44f9c639ffb2d5a32a7685164f5d40ae84
title: Verwenden einer Zertifizierung, um Benutzern das Auffinden von vertrauenswürdigen Daten zu erleichtern
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/datasource_certified.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/datasource_certified.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a0b10042304bac40452bda85ab7b6100e6d84f60a4403e3f40bac74a40321327
description: Certify data sources to help users find trusted, recommended data on Tableau Server or Tableau Cloud.
---
[Zum Hauptinhalt springen](#main-content)

# Verwenden einer Zertifizierung, um Benutzern das Auffinden von vertrauenswürdigen Daten zu erleichtern

In einer Selfservice-Umgebung mit mehreren Publishern ist es üblich, dass ein Projekt unter Tableau Server eine Vielzahl von Inhalten enthält, die ähnlich benannt sind, auf den gleichen oder ähnlichen zugrunde liegenden Daten basieren oder ohne beschreibende Informationen veröffentlicht werden. In diesem Fall haben Analysten möglicherweise kein Vertrauen in die Daten, die sie verwenden sollten.

Um Ihren Benutzern zu helfen, die Daten zu finden, die für ihre Art der Analyse zuverlässig und empfohlen sind, können Sie die Daten _bestätigen_, die den Datenstandards Ihres Unternehmens entsprechen.

Eine Zertifizierung ist eine Ergänzung zur Funktion [Empfehlungen Schulungsplan](https://help.tableau.com/current/server-linux/de-de/maintenance_set.htm#Recommendations_admin), die eine Möglichkeit bietet, Datenquellen durch Kuration heraufzustufen.

Zusätzlich zur Zertifizierung veröffentlichter Datenquellen, wenn Sie über eine Datenmanagement\-Lizenz für Tableau Server oder Tableau Cloud verfügen:

- Sie können, wenn Tableau Catalog aktiviert ist, Datenbanken und Tabellen zertifizieren, die mit Ihren Tableau-Inhalten verknüpft sind. (Weitere Informationen zu Tableau Catalog finden Sie unter "Über Tableau Catalog" in der [Tableau Server](https://help.tableau.com/current/server/de-de/dm_catalog_overview.htm)\- oder [Tableau Cloud](https://help.tableau.com/current/online/de-de/dm_catalog_overview.htm)\-Hilfe.)
- Ab Tableau 2022.1 können Sie virtuelle Verbindungen und virtuelle Verbindungstabellen zertifizieren.

## So erleichtern Zertifizierungen Benutzern das Finden von vertrauenswürdigen Daten

Wenn Sie ein Asset zertifizieren, sehen die Benutzer ein grünes Emblem oder ein grünes Häkchen, je nachdem, wo das Asset angezeigt wird.

![Zertifizierungsemblem in der Datenbank](/tableau/current/de-de/server-linux/de-de/Img/datasource_cert_badge_1.png)

![Zertifizierungsemblem für die Datenquelle, wie es in der Webdokumenterstellung oder in Desktop angezeigt wird](/tableau/current/de-de/server-linux/de-de/Img/datasource_cert_badge_2.png)

![Zertifizierungsemblem für die Datenquelle, wie es in der Serverlistenansicht angezeigt wird](/tableau/current/de-de/server-linux/de-de/Img/datasource_cert_badge_3.png)

Zertifizierte Datenquellen haben einen höheren Rand in Suchergebnissen und werden den empfohlenen Datenquellen hinzugefügt.

Darüber hinaus können Sie Hinweise zum Zertifizierungsstatus bereitstellen, die angezeigt werden, wenn Benutzer auf das Emblem klicken. Oder in einer QuickInfo, wenn sie den Mauszeiger über das Datenquellensymbol in der Webdokumenterstellung oder Tableau Desktop bewegen. Aus den Informationen geht auch hervor, wer die Datenquelle zertifiziert hat.

![](/tableau/current/de-de/server-linux/de-de/Img/datasource_cert_badge_tooltip.png)

## Erstellung von Richtlinien für die Auswahl der zu zertifizierenden Daten

Wie die meisten Funktionen von Tableau ist auch die Zertifizierung flexibel. Sie können für Ihre Organisation die Kriterien festlegen, anhand derer Sie bestimmen, wann ein Asset zu zertifizieren ist. Wenn Sie dies tun, sollten Sie Ihre Richtlinien dokumentieren und mit anderen teilen. Die Richtlinien können Ihnen und anderen Administratoren oder Projektleitern helfen, mit Ihren Zertifizierungsentscheidungen konsistent zu sein. Sie können Benutzern auch dazu dienen, zu verstehen, was eine Zertifizierung bedeutet.

Unabhängig davon, ob Sie dieselben Zertifizierungskriterien für alle Projekte verwenden oder eindeutige Kriterien für jedes Projekt definieren, ist es wichtig, zu verstehen, was eine Zertifizierung in Ihrer Umgebung bedeutet.

## Wer kann Daten zertifizieren?

Um eine Datenquelle zu zertifizieren, müssen Sie

- ein Server- oder Site-Administrator sein _oder_
- eine Site-spezifische Rolle als Explorer (kann publizieren) oder Creator haben _und_ der Projekteigentümer sein oder die Funktion des Projektleiters in dem Projekt haben, welches die Daten enthält, die Sie zertifizieren möchten.

Um virtuelle Verbindungen und virtuelle Verbindungstabellen zu zertifizieren, benötigen Sie eine Datenmanagement\-Lizenz in Ihrer Umgebung, und Sie müssen

- ein Server- oder Site-Administrator sein _oder_
- eine Site-spezifische Rolle als Explorer (kann publizieren) oder Creator haben _und_ der Projekteigentümer sein oder die Funktion des Projektleiters in dem Projekt haben, welches die Daten enthält, die Sie zertifizieren möchten.

Um Datenbanken oder Tabellen zu zertifizieren, müssen Sie in Ihrer Umgebung Tableau Catalog aktiviert haben und

- ein Server- oder Site-Administrator sein _oder_
- über die Funktion Berechtigungen verwalten in der Datenbank verfügen, um diese Datenbank oder alle Tabellen in dieser Datenbank zu zertifizieren.

## Wie man Daten zertifiziert

Was für Daten Sie zertifizieren können, hängt davon ab, welche Berechtigungen Sie besitzen und ob Sie über eine Datenmanagement\-Lizenz verfügen und Tableau Catalog in Ihrer Umgebung aktiviert ist.

- Alle Benutzer mit Berechtigungen können Datenquellen zertifizieren.
- Wenn Sie über eine Datenmanagement\-Lizenz verfügen, können Benutzer mit Berechtigungen auch virtuelle Verbindungen und virtuelle Verbindungstabellen zertifizieren.
- Wenn Sie über eine Datenmanagement\-Lizenz verfügen und Tableau Catalog aktiviert ist, können Benutzer mit Berechtigungen auch Datenbanken, Tabellen und Dateien zertifizieren.

So zertifizieren Sie ein Asset:

Hinweis: In Tableau Cloud ab Februar 2024 und ab Tableau Server 2024.2 können Sie Zertifizierungen mithilfe des konsolidierten Dialogfelds „Datenbeschriftungen“ hinzufügen und entfernen, anstatt in separaten Dialogfeldern für jeden Beschriftungstyp. Informationen zum Dialogfeld "Datenbeschriftungen" finden Sie unter [Das Dialogfeld „Datenbeschriftungen“](https://help.tableau.com/current/server-linux/de-de/dm_labels.htm#data-labels-dialog).

1. Suchen Sie nach dem Asset oder navigieren Sie zu dem Asset. Wie Sie zu einem Asset navigieren, hängt von der Art des Assets ab, das Sie zertifizieren möchten:
    - Datenquelle oder virtuelle Verbindung: Wählen Sie auf der Seite Erkunden die Option Alle Datenquellen oder Alle virtuellen Verbindungen aus.
    - Virtuelle Verbindungstabelle: Wählen Sie auf der Seite Erkunden Alle virtuellen Verbindungen und dann die virtuelle Verbindung aus, die die virtuelle Verbindungstabelle enthält, die Sie zertifizieren möchten. Wählen Sie dann die virtuelle Verbindungstabelle aus.
    - Datenbank oder Tabelle: Navigieren Sie auf der Seite Erkunden zur Datenbank oder zur Tabelle. Alternativ dazu können Sie auch auf der Seite Externe Assets die Option Datenbanken und Dateien oder Tabellen und Objekte auswählen.
2. Wählen Sie auf der Seite das Menü Weitere Aktionen (....) neben dem Namen des zu zertifizierenden Assets.
3. Wählen Sie Datenbeschriftungen > Zertifizierung (oder in Tableau Server 2023.1 und früheren Versionen Zertifizierung bearbeiten) aus.
4. Aktivieren Sie das Kontrollkästchen Zertifiziert. (In früheren Versionen von Tableau Server verwenden Sie den Umschalter.)
5. Falls gewünscht, fügen Sie eine Nachricht hinzu. Diese stellt Benutzern mehr Kontext zum Zertifizierungsstatus, zur vorgesehenen Verwendung für die Daten oder andere hilfreiche Informationen bereit. Die Angaben, die Sie im Abschnitt Nachricht hinzufügen, werden im Zertifizierungsemblem oder in der QuickInfo angezeigt, wie schon zuvor im Abschnitt [So erleichtern Zertifizierungen Benutzern das Finden von vertrauenswürdigen Daten](#certify-how-it-helps) erwähnt. Sie können den Text in einer Nachricht fett, unterstrichen und kursiv formatieren und einen Link oder ein Bild einfügen. Um Tipps zur Textformatierung anzuzeigen, klicken Sie auf das Informationssymbol (i) über der Schaltfläche Speichern. (Ab Tableau Cloud Februar 2024 ist die Nachricht optional. In früheren Versionen von Tableau Cloud und Tableau Server war sie erforderlich.)
    
    ![](/tableau/current/de-de/server-linux/de-de/Img/datasource_cert_certify_checkbox.png)
6. Wählen Sie Speichern aus.

## Anpassen der Zertifizierung

Ab der Tableau Cloud-Version vom Juni 2023 und Tableau Server 2023.3 kann ein Administrator mithilfe des Beschriftungsmanagers auf der Seite "Datenbeschriftungen" oder der REST-API die Zertifizierungsbeschreibung ändern, die Benutzern im Zertifizierungsdialog angezeigt wird. Weitere Informationen dazu finden Sie unter [Verwalten von Datenbeschriftungen](https://help.tableau.com/current/server-linux/de-de/dm_labels_manage.htm).