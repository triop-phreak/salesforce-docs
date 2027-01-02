---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 12a0c5337b8f6b2e6d0bef71ce1d92f0a11473f526148d340500e5e7cf4c3616
title: Visuelle Segmenterstellung in Data 360
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/segments.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/segments.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c9f1ed4035ed04a7c1948e82ecab15695b3717e54632785210581ba0f5efe616
description: Create visual segments in Tableau and send them to Salesforce Data 360.
products:
  - Tableau Cloud
---
[Zum Hauptinhalt springen](#main-content)

# Visuelle Segmenterstellung in Data 360

Durch die Segmentierung können Datenanalysten relevante Datenabschnitte aus ihren Analysen in Tableau zusammenstellen und diese nahtlos in [Salesforce Data 360](https://www.salesforce.com/products/data/) übertragen. Nach der Übertragung nach Data 360 können Marketingfachleute verschiedene Plattformen nutzen (z. B [Data 360 for Marketing](https://www.salesforce.com/products/data-cloud-marketing/)), um schnell wirkungsvolle Maßnahmen zur Verbesserung von Marketingkampagnen zu ergreifen.

## Über Segmentierung

### Übersicht und Beispiele

Die Segmentierung, die in Tableau beginnt, bietet Analysten die Möglichkeit, ihre Zielgruppe (für gewöhnlich Kunden) visuell zu erkunden und Daten zu relevanten Teilen der Zielgruppe an Data 360 zu senden. Von Data 360 aus können Marketingfachleute die Daten in anderen Salesforce-Clouds oder -Plattformen veröffentlichen, um weitere Analysen durchzuführen und Maßnahmen zu ergreifen.

Um die Vorteile der Segmentierung und ihre Funktionsweise besser zu verstehen, betrachten wir einen wahrscheinlichen Anwendungsfall. Ein Datenanalyst, der eine Analyse von Daten zu einer laufenden Marketingkampagne in Tableau überprüft, identifiziert ein Segment, in dem das Engagement niedriger als bei der gesamten Zielgruppe der Kampagne liegt. Der Datenanalyst weiß, dass es sich hierbei um eine wichtige Teilmenge der Gesamtdaten handelt, und dass sich das Marketingteam darum kümmern sollte. Daher sendet der Datenanalyst dieses problematische Segment an Data 360.

In Data 360 kann ein Mitglied des Marketingteams (oder eine Marketingfachkraft) auf das Segment zugreifen. Sie kann sich eine gefilterte Ansicht der Kampagnendaten ansehen, die zu der Gruppe mit niedrigem Engagement gehören. Der fokussierte Ausschnitt der Gesamtdaten macht es für den Marketer einfacher, die erforderlichen Maßnahmen zu bestimmen, um das Engagement zu verbessern.

Unter Berücksichtigung dieses Maßnahmenplans veröffentlicht der Marketer dann das Segment in Salesforce Marketing Cloud oder einer ähnlichen Plattform, auf der die ursprüngliche Kampagne erstellt wurde.

In diesem Beispiel und ähnlichen Szenarien profitiert der Datenanalyst von den soliden Analysefunktionen in Tableau und leitet seine Schlussfolgerungen effizient an den Marketer weiter. Der Marketer wiederum greift auf eine gezielte Ansicht von Daten zu, die für ihn relevant sind, und die er verwalten und an die bei ihm in Einsatz befindlichen Marketingtools senden kann. Am wichtigsten ist, dass die Kunden von Marketingkampagnen profitieren, die sie effektiv erreichen.

### Ablauf

Mithilfe der Segmentierung können Sie die Zusammenarbeit zwischen Datenanalysten, die in Tableau arbeiten, und Marketingfachleuten, die in Data 360 und verbundenen Marketingplattformen arbeiten, optimieren. Der typische Ablauf sieht so aus:

1. Der Datenanalyst verwendet eine Visualisierung in Tableau, um eine Teilmenge der Kundendaten zu identifizieren und analysieren, die für Marketers relevant, aussagekräftig und umsetzbar ist.
2. Der Datenanalyst erstellt aus seiner Tableau-Visualisierung ein Segment der Zielgruppendaten und sendet es an Data 360.
3. Die Marketingfachkraft greift über Data 360 auf das Segment zu. Von dort aus erstellt er einen Aktionsplan für die Segmentdaten und sendet ihn an ihr Aktivierungsziel. Das Aktivierungsziel ist typischerweise eine Marketingplattform oder ein Tool, das das Marketingteam zur Verwaltung von Marketingkampagnen verwendet, wie zum Beispiel [Data 360 for Marketing](https://www.salesforce.com/products/data-cloud-marketing/).
4. Der Marketer startet die Marketingkampagne vom Aktivierungsziel aus und analysiert die Kampagnenergebnisse auf einer Plattform seiner Wahl.

### Weitere Informationen

Weitere Informationen über Segmentierung finden Sie in den folgenden hilfreichen Ressourcen:

- [Segmentierung](https://help.salesforce.com/s/articleView?id=sf.c360_a_create_segments.htm&type=5) (Salesforce-Hilfe) – Erfahren Sie in einem umfassenden Überblick mehr über Segmentierung und Aktivierung in Data 360.
- [Segmentierungs- und Aktivierungsmodul](https://trailhead.salesforce.com/content/learn/modules/customer-360-audiences-segmentation?trailmix_creator_id=mcguide2&trailmix_slug=customer-360-audiences-and-the-ethical-use-of-data) (Trailhead) – Erfahren Sie, wie Sie mit Data 360 Marketingsegmente erstellen, filtern und aktivieren.
- [Beispiele für Segmentierungsfilter](https://help.salesforce.com/s/articleView?id=sf.c360_a_examples_of_segmentation_filters.htm&type=5) (Salesforce-Hilfe) – Informieren Sie sich über gängige Anwendungsfälle für die Segmentierung und lassen Sie sich zum Erstellen eigener Segmente inspirieren.
- [Data 360 und die ethische Nutzung von Daten](https://trailhead.salesforce.com/de/users/mcguide2/trailmixes/customer-360-audiences-and-the-ethical-use-of-data) (Trailhead) – Erfahren Sie, wie Sie beim Erstellen von Marketingsegmenten in Data 360 ethische Praktiken anwenden können.

## Anforderungen für Segmentierung

### Lizenzanforderungen

Um ein Segment in Tableau zu erstellen, benötigen Datenanalysten eine Creator-Lizenz für Tableau Cloud.

Um ein Segment in Data 360 zu veröffentlichen, benötigen Marketingfachleute Folgendes:

- Developer-, Enterprise-, Performance- oder Unlimited-Salesforce-Edition
- Zusatzlizenz zur Segmentierung und Aktivierung in Data 360 (**Hinweis:** Ab September 2025 wird diese Zusatzlizenz nicht mehr benötigt. Weitere Informationen finden Sie unter [Änderungen an Lizenzen, Credits und Berechtigungssätzen für Data 360 im Zeitraum September bis November 2025](https://help.salesforce.com/s/articleView?id=005131350&type=1 "Link zur Salesforce Data 360-Hilfe").
- Data 360-Standardberechtigungssatz und die entsprechenden marketingspezifischen Berechtigungen (siehe [Data 360-Standardberechtigungssätze](https://help.salesforce.com/s/articleView?id=sf.c360_a_userpermissions.htm&type=5) für mehr Informationen)
- (Empfohlen) [Data 360 for Marketing](https://www.salesforce.com/products/data-cloud-marketing/) zum Aktivieren von Segmenten
- (Optional) Die Ad Audiences-Zusatzlizenz für Data 360 zum Aktivieren von Segmenten für Werbeplattformen

### Anforderungen an Daten

#### Datenquellen und Verbindungen

Um ein Segment zu erstellen, muss Ihre [Datenquelle](https://help.tableau.com/current/pro/desktop/de-de/datasource_prepare.htm) eine einzelne [Direktverbindung zu Live-Daten](https://www.tableau.com/de-de/blog/tableau-online-tips-extracts-live-connections-cloud-data-53351) (keine Extrakte) verwenden und Ihre Visualisierung muss eine einzelne Datenquelle verwenden. Veröffentlichte Datenquellen, mehrere Verbindungen und mehrere Datenquellen werden nicht unterstützt.

#### Konfiguration des Datenmodell

Beim Konfigurieren Ihres Datenmodells in Data 360 müssen Sie darauf achten, dass Sie:

- Eine Verbindung zu einem Profil-DMO herstellen und das Profil-DMO auf der Registerkarte „Datenquelle“ als ganz links befindliche Tabelle festlegen
- Nur einen einzigen [Primärschlüssel](https://help.salesforce.com/s/articleView?id=sf.c360_a_primary_key.htm&type=5) verwenden

Beim Konfigurieren Ihres Datenmodells in Tableau müssen Sie darauf achten, dass Sie:

- Eine Tabelle verwenden, die nur ein einziges Mal in der Datenquelle verwendet wird.
- Nur eine einzige Tabelle in der logischen Ebene verwenden (mehrere logische Tabellen werden nicht unterstützt).
- Vereinigungen oder benutzerdefinierte SQL-Tabellen vermeiden.
- Nur Verknüpfungen zwischen DMOs verwenden, die mit vorhandenen Data 360-Beziehungen übereinstimmen.
- Verwenden Sie lineare Verknüpfungen zwischen DMOs, bei denen jedes Objekt nur mit einem einzigen Objekt verknüpft ist (anstatt mehrere Objekte mit demselben Objekt zu verknüpfen).  
      
    Beispielsweise bilden Sie statt:  
    ![Beispiel für einen inkompatiblen Join, der mehrere Tabellen mit demselben Objekt verbindet](/tableau/current/de-de/pro/desktop/de-de/Img/segments_joins1.png)  
      
    Gehen Sie folgendermaßen vor:  
    ![Beispiel für eine kompatible Verknüpfung von drei Tabellen, die jeweils nur mit einem einzigen Objekt verknüpft sind](/tableau/current/de-de/pro/desktop/de-de/Img/segments_joins2.png)
- JOIN-Ausdrücke verwenden, die nur Felder (Berechnungen und mehrere Verknüpfungen aus einer einzelnen Tabelle werden nicht unterstützt) und den Gleichheitsoperator (andere Operatoren werden nicht unterstützt) enthalten.

Wenn Sie Ihr Datenmodell in Tableau mit Ihrem Datenmodell in Data 360 verbinden, können Sie alle erforderlichen Teile des Modells mithilfe von [Tableau-Verknüpfungen](https://help.tableau.com/current/pro/desktop/de-de/joining_tables.htm) neu erstellen.

#### Authentifizierung

Um Segmente in Tableau zu erstellen, müssen Sie Tableau erlauben, über den Salesforce Data Cloud-Connector eine Verbindung zu Data 360 herzustellen. Wenn der Data 360-Connector noch nicht für Ihre Tableau-Site konfiguriert ist, [führen Sie diese Schritte durch](https://help.tableau.com/current/server/de-de/config_oauth_sfdc_cdp.htm).

Fügen Sie in der verbundenen App die folgenden Bereiche hinzu:

- ANSI-SQL-Abfragen in Data Cloud-Daten durchführen (cdp\_query\_api)
- Customer Data Platform-Profildaten verwalten (cdp\_profile\_api)
- Daten der Customer Data Platform Ingestion API verwalten (cdp\_ingest\_api)
- Segmentierung von Data 360-Daten durchführen (cdp\_segment\_api).

#### Anforderungen bezüglich Benutzerberechtigungen

Um ein Segment zu erstellen, arbeiten Sie mit Ihrem Salesforce-Administrator zusammen, um zu bestätigen, dass Sie Zugriff auf die folgenden Anwendungsprogrammierschnittstellen (APIs) haben:

- Schreibzugriff auf die [Create Segment API](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_cdp_ssot_segments.htm) (API für das Erstellen von Segmenten)
- Lesezugriff auf die [Data 360 Metadata API](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360a_api_metadata_api.htm)

#### Anforderungen an Felder

Wenn Sie ein Segment erstellen, verwenden Sie in Ihren Filtern Felder, die entweder in der Datenbank vorhanden sind (anstatt von Feldern, die von Tableau erstellt werden), oder [Gruppen](https://help.tableau.com/current/pro/desktop/de-de/sortgroup_groups_creating.htm). Felder, die in andere Datentypen umgewandelt werden, können Fehler verursachen.

Felder der folgenden Typen werden in Segmentfiltern nicht unterstützt:

- Kennzahlen mit MEDIAN-, PERCENTILE- oder ATTR-Aggregationen
- Tabellenberechnungen
- Berechnungen
- Partitionen
- Gruppen basierend auf Sätzen, Berechnungen oder kombinierten Feldern
- Von Tableau generierte Felder, wie zum Beispiel:
    
    - Metadaten-Felder (Kennzahlnamen/-werte)
    - Generierte kartenbezogene Felder (Breitengrad und Längengrad)
    - Tabellentypfelder (Anzahl von Objekt oder logische Tabelle)
- Berechnete Statistiken
- Cluster

#### Anforderungen an Filter

Wenn Sie ein Segment erstellen, werden gemäß Ihrer Konfiguration mehrere Filter angewendet. Segmentfilter können eine Kombination aus Datenquellenfiltern, Kontextfiltern, Ansichtsfiltern und Filtern, die auf der Auswahl in einer Visualisierung basieren, umfassen.

Verwenden Sie quantitative Filter für:

- Eine Kennzahl (mit oder ohne Aggregation)
- Einen Datumsbereich

Verwenden Sie Kategoriefilter für Segmente mit einzelnen ausgewählten Werten.

Die folgenden Filtertypen werden in Segmenten nicht unterstützt:

- Kategoriefilter mit einem Top-, Platzhalter- oder Bedingungsfilter
- Filter, die relativ zu einem aktuellen Datum filtern, aber nicht nach Datum und Jahr für die nächsten/letzten N
- Filter, die relativ zu einem aktuellen Datum filtern, aber nicht nach Datum, Monat und Jahr für den aktuellen Zeitraum
- Datumsfilter mit Monat/Tag/Jahr
- Datumsfilter mit Datumskürzung
- Datumsfilter mit einem exakten Vergleich eines Datum/Uhrzeit-Wertes mit einem anderen Datum/Uhrzeit-Wert

Relative Datumsfilter mit einem angegebenen Ankerdatum werden unterstützt.

## Erstellen eines Segments mithilfe von Engagement-Daten

Um in Data 360 ein Segment aus Tableau mithilfe von Engagement-Daten zu erstellen, müssen Sie das korrekte Datenmodell in Tableau mithilfe von Verknüpfungs-Klauseln konfigurieren.

Verwenden Sie Verknüpfungen innerhalb einer einzelnen logischen Tabelle und führen Sie die Verknüpfung über dasselbe Feld aus, das in der Registerkarte „Datenmodell“ (Data Model) in Data 360 in den Beziehungen definiert ist.

Um beispielsweise ein Segment mit E-Mail-Engagement-Daten für das Unified Individual in Tableau zu erstellen, konfigurieren Sie Ihr Datenmodell und ordnen Sie die Beziehungen wie gezeigt zu.

![Datenmodellzuordnung mit E-Mail-Engagement-Daten und Unified Individual](/tableau/current/de-de/pro/desktop/de-de/Img/UnifiedInd1.png)  
![Datenmodellzuordnung mit E-Mail-Engagement-Daten und Unified Individual](/tableau/current/de-de/pro/desktop/de-de/Img/UnifiedInd2.png)  
![Datenmodellzuordnung mit E-Mail-Engagement-Daten und Unified Individual](/tableau/current/de-de/pro/desktop/de-de/Img/UnifiedInd3.png) ![Datenmodellzuordnung mit E-Mail-Engagement-Daten und Unified Individual](/tableau/current/de-de/pro/desktop/de-de/Img/UnifiedInd4.png)

**Hinweis:** Dieses Beispiel dient nur zur Veranschaulichung. Die Daten in Ihrer Data 360-Instanz verwenden möglicherweise andere Beziehungen.

## Erstellen eines Segments in Tableau

1. Wählen Sie in Tableau den gewünschten Teil der Daten in Ihrer Visualisierung aus, klicken Sie dann mit der rechten Maustaste und wählen Sie Segment in Salesforce veröffentlichen aus.
    
    ![Eine Visualisierung, in der ein Teil der Daten ausgewählt ist und das Menü mit ausgewählter Option „Segment in Salesforce veröffentlichen“ angezeigt wird](/tableau/current/de-de/pro/desktop/de-de/Img/TableauSegmentMenu.png)
2. Konfigurieren Sie Ihr Segment im Dialogfeld Segment für Data 360 erstellen (Create Segment for Data 360).
    
    Segmentname ist erforderlich. Der Name muss mit einem Buchstaben beginnen und darf nur alphanumerische Zeichen und Unterstriche enthalten. Der Name darf keine aufeinanderfolgenden Unterstriche enthalten, nicht mit einem Unterstrich enden, und Leerzeichen sind nicht zulässig. In Data 360 wird als Segmentname der Name angezeigt, den Sie im Feld Segmentname angeben, zuzüglich eines Zeitstempels des Zeitpunktes, zu dem Sie das Segment erstellt haben.
    
    Wenn Sie Filter in dem Dialogfeld hinzufügen, werden die Namen der Filterfelder unter Regeln angezeigt.
    
    Sie können den Mauszeiger über eine Regel bewegen, um mehr darüber zu erfahren, beispielsweise über den Filter oder die Markierungsauswahl, auf der die Regel basiert. Mehrere Regeln filtern möglicherweise nach demselben Feld. Wenn Sie jedoch mehr über die Ursprünge einer Regel erfahren, können Sie Dubletten leichter identifizieren.
    
    Beim Hinzufügen der einzelnen Filter wird die in dem Segment enthaltene Bevölkerungsanzahl angezeigt. Die Bevölkerungsanzahl stellt die Anzahl der einzelnen Datenpunkte (für gewöhnlich Kunden) dar, die Ihre Filterkriterien erfüllen. Mithilfe der Bevölkerungsanzahl können Sie überprüfen, ob Ihr Segment wie erwartet funktioniert, indem Sie bestätigen, dass die Anzahl in Tableau und in Data 360 identisch ist. Beachten Sie, dass Tableau alle einzelnen Datensätze in Ihrer Visualisierung zählt, das Segment jedoch nur Einzelpersonen. Um Einzelpersonen in einer Tableau-Visualisierung anzuzeigen, die mit der Segmentanzahl übereinstimmen, verwenden Sie die aggregierte Funktion „Count Distinct“ (COUNTD).
    
    Wenn Sie Regeln hinzufügen, wird Beschreibung mit Details dazu vorab ausgefüllt. Sie können die Beschreibung nach Bedarf bearbeiten, die maximale Länge ist jedoch auf 255 Zeichen begrenzt. Eine Beschreibung ist optional, kann aber das Auffinden des Segments in Data 360 erleichtern.
3. Klicken Sie auf Erstellen. Wenn das Segment erstellt wird, wird eine Bestätigungsmeldung mit einem Link zum Anzeigen des Segments in Data 360 angezeigt.
    
    ![Meldung mit der Bestätigung, dass das Segment veröffentlicht wurde, und einem Link, unter dem es in Data Cloud angezeigt werden kann](/tableau/current/de-de/pro/desktop/de-de/Img/SegmentToast.png)
    
    Wenn Sie eine Fehlermeldung erhalten, nachdem Sie auf Erstellen geklickt haben, müssen Sie bestätigen, dass Sie die [Anforderungen zum Veröffentlichen in Data 360](#Requirem) erfüllen, und [den Status der Salesforce-Instanz Ihrer Organisation überprüfen](https://help.salesforce.com/s/articleView?id=000384755&type=1).
4. Klicken Sie in der Bestätigungsmeldung auf In Data 360 anzeigen (View in Data 360).
    
    Bei in Tableau erstellten Segmenten können Sie Segmentname, Beschreibung und Veröffentlichungszeitplan in Data 360 ändern. Klicken Sie dazu auf Eigenschaften bearbeiten.
    
    Die Regeln eines Segments, nachdem Sie es veröffentlicht haben, können Sie nicht mehr ändern. Stattdessen müssen Sie [das Segment in Data 360 löschen](https://help.salesforce.com/s/articleView?id=sf.c360_a_delete_segment.htm&type=5) und ein neues in Tableau erstellen.
5. Über Data 360 kann Ihr Marketingteam [das Segment in den entsprechenden Aktivierungszielen veröffentlichen](https://help.salesforce.com/s/articleView?id=sf.c360_a_publish_segment.htm&type=5).