---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d21321cb17cd68c632115d8f7620f6c9fb8fa018882509f899a70f6772aeb234
title: Verwendung der Verzweigung für die Folgeanalyse
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/dm_lineage.md
canonical_url: https://help.tableau.com/current/online/de-de/dm_lineage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b386b720a91ca579580fd2d13f1f9523baf1f2de6b6f017ccbd78786b74a2328
description: Use Tableau Catalog lineage to perform impact analysis and contact affected owners.
products:
  - Tableau Data Management
---
[Zum Hauptinhalt springen](#main-content)

# Verwendung der Verzweigung für die Folgeanalyse

Zu wissen, woher Ihre Daten stammen, ist der Schlüssel zum Vertrauen in die Daten. Zu wissen, wer sie sonst noch verwendet, bedeutet, dass Sie die Auswirkungen von Änderungen an Daten in Ihrer Umgebung analysieren können. Die Verzweigungsfunktion in Tableau Catalog hilft Ihnen bei beiden Themen.

Wenn Sie eine Datenverwaltungslizenz besitzen und Tableau Catalog aktiviert haben, haben Sie Zugriff auf Herkunftsinformationen für Ihre Inhalte. Weitere Informationen zu Tableau Catalog finden Sie unter "Über Tableau Catalog" in der [Tableau Server](https://help.tableau.com/current/server/de-de/dm_catalog_overview.htm)\- oder [Tableau Cloud](https://help.tableau.com/current/online/de-de/dm_catalog_overview.htm)\-Hilfe.

## Navigation durch "Verzweigung"

Um die Herkunft eines Assets anzuzeigen, navigieren Sie zunächst zur Seite des Assets. Zu Ihren Optionen für diesen Schritt gehören:

- Suchen Sie nach dem Asset und wählen Sie es aus.
- Navigieren Sie dorthin über Erkunden.
- Wenn es sich um ein externes Asset (z. B. eine Datenbank oder Tabelle) handelt, das nicht in einem Projekt enthalten ist, navigieren Sie dorthin über Externe Assets. (Diese Option funktioniert auch für externe Assets, die in Projekten _sind_.)

Wählen Sie dann die Registerkarte Herkunft aus.

Wenn Ihnen eine Registerkarte "Herkunft" angezeigt wird, Sie aber keine Lizenz besitzen, die Datenmanagement beinhaltet, wird Ihnen nach einem Klick auf die Registerkarte "Herkunft" eine Heraufstufung für Datenmanagement angezeigt. Die Werbeanzeige kann in Ihren Kontoeinstellungen deaktiviert werden.

**Hinweis:** Verzweigungsdaten für Schemata werden nicht angezeigt, wenn das Schema Parameterwerte enthält. Für weitere Informationen zum Arbeiten mit Parametern in Schemata siehe [Erstellen und Verwenden von Parametern in Schemata](https://help.tableau.com/current/prep/de-de/prep_parameters.htm) in der Tableau Prep-Hilfe.

![Die Verzweigung wird auf der Registerkarte "Verzweigung" der Inhaltsseite angezeigt](/tableau/current/de-de/online/de-de/Img/dm_lineage_content.png)

Unter "Verzweigung" werden Abhängigkeiten in Bezug auf den Verzweigungsanker angezeigt, bei dem es sich um das ausgewählte Asset handelt. Ein Verzweigungsanker kann eine Datenbank, Tabelle, Arbeitsmappe, veröffentlichte Datenquelle, virtuelle Verbindung, virtuelle Verbindungstabelle, Pulse-Metrikdefinition oder ein Schema sein. (Im ersten Beispiel handelt es sich beim Anker um die Datenquelle "Orders (superstore)" und im zweiten Beispiel um die Tabelle "Batters".) Alle Assets unter dem Anker hängen entweder direkt oder indirekt vom Anker ab und werden als Ausgaben oder nachgelagerte Assets bezeichnet. Die Assets über dem Anker sind die Assets, von denen der Anker entweder direkt oder indirekt abhängig ist, und werden als Eingaben oder vorgelagerte Assets bezeichnet.

![Der Verzweigungsbereich wird auf der rechten Seite einer Tabellen- oder Datenbankseite angezeigt.](/tableau/current/de-de/online/de-de/Img/dm_lineage_example.png)

Ab Juni 2024 werden in Tableau Cloud Pulse-Metrikdefinitionen in der Verzweigung angezeigt. (In Tableau Server ist Tableau Pulse nicht verfügbar.)

Ab Tableau Cloud Juni 2023 und Tableau Server 2023.3 umfassen Herkunftsseiten für Datenquellen Such- und Filterfunktionen (oben rechts in der Feldliste), mit denen Sie schnell interessante oder relevante Felder finden können.

Wenn Sie ein Feld in einer Datenquelle oder einer Spalte in einer Tabelle auswählen, wird die Verzweigung gefiltert, sodass nur nachgelagerte Assets angezeigt werden, die vom Feld (oder der Spalte) oder den vorgelagerten Eingaben für das Feld (oder die Spalte) abhängig sind, wie in diesem Tabellenbeispiel "Batters", das die für die Spalte "Spiele" gefilterte Verzweigung zeigt:

![Die Verzweigung wird gefiltert, um die Anzahl der Assets anzuzeigen, die das ausgewählte Feld oder die ausgewählte Spalte enthalten.](/tableau/current/de-de/online/de-de/Img/dm_lineage_filter.png)

Sie können ein vorgelagertes oder nachgelagertes Asset im Bereich "Verzweigung" auswählen, um die zugehörigen Details anzuzeigen. Wenn Sie beispielsweise "Datenquellen" auswählen, erscheint die Liste der Datenquellen, die von dieser Tabelle abhängen, links neben dem Bereich "Verzweigung".

Im Bereich "Verzweigung" können Sie zu jedem Asset navigieren, das sich auf Ihre ursprüngliche Auswahl bezieht (in diesem Fall zu der Tabelle), indem Sie den für Sie interessanten Links folgen.

### Eingebettetes Asset wird in "Externe Assets" angezeigt

Tableau Catalog behandelt ein externes Asset als "eingebettet", wenn bei der Veröffentlichung einer Datenquelle oder Arbeitsmappe das Kontrollkästchen Externe Dateien einbeziehen aktiviert ist. Wenn ein externes Asset (Datenbank, Tabelle oder Datei) in veröffentlichten Tableau-Inhalten (Arbeitsmappen, Datenquellen und Schemata) eingebettet ist, wird das externe Asset vom Inhalt verwendet, kann jedoch für andere Benutzer nicht freigegeben werden. Das eingebettete externe Asset erscheint in der vorgelagerten Verzweigung seines Tableau-Inhalts und wird unter "Externe Assets" aufgeführt.

Um zu sehen, ob ein externes Asset eingebettet ist, navigieren Sie zur Detailseite des externen Assets, und überprüfen Sie, ob "Eingebettetes Asset" unter Kategorie aufgeführt ist.

!["Eingebettetes Asset" wird unter der Beschriftung "Kategorie" angezeigt](/tableau/current/de-de/online/de-de/Img/dm_embedded_asset.png)

Informationen zu eingebetteten Daten finden Sie in der Tableau Desktop\- und Webdokumenterstellungshilfe unter [Veröffentlichen von unabhängigen oder in Arbeitsmappen eingebetteten Datenquellen](https://help.tableau.com/current/pro/desktop/de-de/publish_datasources_about.htm#publishing-data-separately-or-embedded-in-workbooks).

### Verzweigung und benutzerdefinierte SQL-Verbindungen

Wenn Sie sich die Verzweigung einer Verbindung ansehen, die benutzerdefinierte SQL verwendet, sollten Sie Folgendes beachten:

- Die Verzweigung ist möglicherweise nicht vollständig.
- Catalog unterstützt nicht die Anzeige von Spalteninformationen für Tabellen, die ihm nur durch benutzerdefinierte SQL bekannt sind.
- Felddetailkarten enthalten möglicherweise keine Verknüpfungen zu verbundenen Spalten oder zeigen überhaupt keine verbundenen Spalten an.
- Karten mit Spaltendetails enthalten möglicherweise keine Verknüpfungen zu Feldern, die die Spalte verwenden, oder es werden überhaupt keine Felder angezeigt.

Weitere Informationen finden Sie unter [Tableau Catalog-Unterstützung für benutzerdefiniertes SQL](https://help.tableau.com/current/pro/desktop/de-de/customsql.htm#tableau-catalog-support-for-custom-sql) in der Hilfe zu Tableau Desktop und zur Webdokumenterstellung.

### Catalog unterstützt keine Cubes

Cube-Datenquellen (auch als multidimensionale oder OLAP-Datenquellen bezeichnet) werden von Tableau Catalog nicht unterstützt. Tableau-Inhalte (z. B. eine Datenquelle, Ansicht oder Arbeitsmappe), die auf Cube-Daten basieren, zeigen keine Cube-Metadaten oder Cube-Verzweigung in Catalog an.

## Nichtübereinstimmung zwischen Verzweigungsanzahl und Registerkartenzahl

Möglicherweise stellen Sie eine Diskrepanz bei der Anzahl Assets zwischen dem Tableau Catalog-Verzweigungs-Tool und den Registerkarten in Tableau Server oder Tableau Cloud fest.

Die Nichtübereinstimmung der Zählung erklärt sich dadurch, dass jeder Einzelne – Verzweigungsanzahl gegenüber Registerkartenzahl – Assets auf eine andere Weise zählt. So kann Catalog zu einem bestimmten Zeitpunkt nur Assets zählen, die indiziert sind, während Tableau Server und Tableau Cloud alle veröffentlichten Assets zählt. Weitere Gründe für die Zählunterschiede sind u.a.:

- Sie verfügen über "Ansichts"-Berechtigungen für das Asset.
- Ein Asset ist ausgeblendet.
- Felder werden in einer Arbeitsmappe verwendet.
- Ein Asset ist direkt oder indirekt verbunden.
- Ein Asset befindet sich in einem persönlichen Bereich.

### Beispiel für die Nichtübereinstimmung der Arbeitsmappenanzahl

Als Beispiel erfahren Sie, wie die Registerkartenzahl im Vergleich zur Verzweigungsanzahl für Arbeitsmappen bestimmt wird.

![Die Anzahl der verbundenen Arbeitsmappen auf der Registerkarte beträgt 239, die Anzahl der Arbeitsmappen in der Verzweigung beträgt 230](/tableau/current/de-de/online/de-de/Img/dm_count_mismatch.png)

Eine verbundene Arbeitsmappen-Registerkarte zählt Arbeitsmappen, die beide Kriterien erfüllen:

- Stellt eine Verbindung mit der Datenquelle her (unabhängig davon, ob Felder tatsächlich in der Arbeitsmappe verwendet werden).
- Der Benutzer verfügt über Berechtigungen zum Anzeigen (unabhängig davon, ob es sich um ein Arbeitsblatt, Dashboard oder Story handelt).

Tableau Catalog-Verzweigung zählt Arbeitsmappen, die alle folgenden Kriterien erfüllen:

- Wurde von Tableau Catalog indiziert.
- Stellt eine Verbindung mit der Datenquelle her und verwendet mindestens ein Feld in der Datenquelle.
- Enthält Arbeitsblätter, einschließlich Dashboards oder Storys, die ein Arbeitsblatt enthalten und mindestens ein Feld in der Datenquelle verwenden.

Wenn Metadaten aufgrund eingeschränkter Berechtigungen gesperrt sind oder sich das Asset in einem persönlichen Bereich befindet, zählt Catalog die Arbeitsmappe trotzdem. Anstatt jedoch einige der vertraulichen Metadaten anzuzeigen, wird Berechtigungen erforderlich angezeigt. Weitere Informationen finden Sie im Abschnitt [Zugreifen auf Verzweigungsinformationen](https://help.tableau.com/current/online/de-de/dm_perms_assets.htm#lineage).

## Verwenden Sie E-Mail, um die Eigentümer zu kontaktieren

Am Ende der Verzweigung befinden sich die Besitzer. Die Liste der Besitzer enthält die Personen, die als Besitzer oder Kontakt für die Inhalte nach dem Verzweigungsanker zugewiesen sind.

Sie können eine E-Mail an Eigentümer schicken, um sie über Änderungen an den Daten zu informieren. (Für E-Mail-Besitzer müssen Sie über die Funktion 'Überschreiben' (Speichern) im Inhalt des Verzweigungsankers verfügen.)

1. Wählen Sie Eigentümer, um die Liste der Personen anzuzeigen, die von den Daten in dieser Verzweigung betroffen sind.
2. Wählen Sie die Eigentümer, denen Sie eine Nachricht senden wollen.
3. Klicken Sie auf E-Mail senden, um das E-Mail-Nachrichtenfeld zu öffnen.
4. Geben Sie den Betreff und Ihre Nachricht in das Textfeld ein, und klicken Sie auf Senden.