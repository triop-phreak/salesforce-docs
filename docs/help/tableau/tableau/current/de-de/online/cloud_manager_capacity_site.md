---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: acc1a4d50edd3b1dd048d8e4d60d9b9018ffba454973c900cac7a7f7d549395f
title: Auf Site-Ebene festgelegte Kapazitäten
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/cloud_manager_capacity_site.md
canonical_url: https://help.tableau.com/current/online/de-de/cloud_manager_capacity_site.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 126f8d2894f55ec66fd9c01cf6479aee88a4607a133792030c74447af9341eb3
description: Understand the fixed site-level capacity limits for storage, extracts, flows, and visualizations.
---
[Zum Hauptinhalt springen](#main-content)

# Auf Site-Ebene festgelegte Kapazitäten

Ihre Tableau-Site wird mit Kapazitätsgrenzen erstellt, um den Speicherverbrauch, das Rendern von Visualisierungen und die Reaktionsfähigkeit des Systems zu optimieren.

In diesem Thema werden Kapazitäten behandelt, die fest auf der Site-Ebene festgelegt sind.Die hier behandelten Kapazitäten verstehen sich nicht vollständig als alle Produktlimits.Informationen zu Kapazitäten auf der Mandantenebene, die Site-übergreifend im Mandanten zugewiesen werden können, finden Sie unter [In Tableau Cloud Manager verwaltete Kapazität](https://help.tableau.com/current/online/de-de/cloud_manager_capacity.htm).

## Auf Site-Ebene festgelegte Kapazität

Die folgenden Typen von Kapazitäten sind fest auf der Site-Ebene festgelegt:

- [Speicher](#storage)
- [Extrakte – Täglich, Laufzeit und Speicherbelegung](#extracts)
- [Abonnements – Laufzeit und E-Mail-Größe](#subscriptions)
- [Schemas – Benutzeranforderungen, Täglich, Laufzeit und Speicherbelegung](#flows)
- [Visualisierungen – Zeitüberschreitung, Anforderungsrate, Speicherbelegung](#visualizations)
- [Zusätzliche API- und Befehlszeilenaufrufe](#apis)

### Speicher

Eine Site verfügt über Speicherkapazitäten für Site-Inhalte und individuelle Inhalte.

- **Site-Speicher:** Eine Site verfügt über 1 TB Speicherkapazität.Arbeitsmappen, veröffentlichte Datenquellen und Schemas werden auf diese Speicherkapazität angerechnet.
    
    **Hinweise:**
    
    - Sites mit Enterprise Edition, Tableau+ Edition oder vorhandene Sites mit dem Advanced Management-Add-on erhalten 5 TB Site-Speicher.
    - Von Tableau Bridge generierte Extrakte wirken sich auf die Speicherkapazität der Site aus.Weitere Informationen dazu, welche Kapazitätstypen von Tableau Bridge betroffen sind, finden Sie unter [Bridge und Site-Kapazität](https://help.tableau.com/current/online/de-de/to_bridge_site_capacity.htm).
- **Individuelle Arbeitsmappe, veröffentlichte Datenquelle und Schemagröße:** Eine einzelne Arbeitsmappe, Datenquelle (Live oder Extrakt) oder ein auf Ihrer Site veröffentlichtes Schema sollten nicht größer als 25 GB sein.Für eine optimale Leistung und zur Vermeidung anderer Einschränkungen (wie Abfragenutzung und Laufzeitlimits) sollte ein Inhalt diese Größe nicht überschreiten.
    
    **Hinweise:**
    
    - Wenn Ihre Extraktdatenquelle größer als 10 GB ist, wird empfohlen, entweder eine Direktverbindung zu der Datenbank zu verwenden, die Daten im Extrakt zu aggregieren, um deren Größe zu verringern, oder inkrementelle Extrakte zu verwenden.Häufiges Neuveröffentlichen oder Aktualisieren großer vollständiger Extrakte kann zeitintensiv sein und weist in der Regel darauf hin, dass effizientere Strategien in Betracht gezogen werden sollten, um die Aktualität der Daten zu gewährleisten.
    - Von Tableau Bridge generierte Extrakte unterliegen der Größenbeschränkung.Weitere Informationen dazu, welche Kapazitätstypen von Tableau Bridge betroffen sind, finden Sie unter [Bridge und Site-Kapazität](https://help.tableau.com/current/online/de-de/to_bridge_site_capacity.htm)

### Extrakte – Täglich, Laufzeit und Speicherbelegung

Eine Site verfügt über eine festgelegte Kapazität für tägliche Extraktaktualisierungsaufträge, Laufzeit und Speicherbelegung.

**Hinweis:** Tableau Bridge-Aktualisierungen von eingebetteten Extrakten und virtuellen Verbindungen wirken sich auf die tägliche Extrakt-, Laufzeit- und Speichernutzungskapazität einer Site aus.Weitere Informationen dazu, welche Kapazitätstypen von Tableau Bridge betroffen sind, finden Sie unter [Bridge und Site-Kapazität](https://help.tableau.com/current/online/de-de/to_bridge_site_capacity.htm).

- **Tägliche Aufträge:** Die Kapazität für tägliche Aufträge ist die Anzahl freigegebener Stunden, die jede Site pro Creator-Lizenz an einem Tag mit der Ausführung aller Aufträge auf der Site verbringen kann.Ein Serverprozess, der als Hintergrundprozesskomponente bezeichnet wird, initiiert diese Aufträge und führt sie aus.Eine Site mit mehr Creator-Lizenzen erhält mehr Kapazität für tägliche Aufträge (Hintergrundprozesskomponente), um die Anforderungen einer größeren Site-Population zu erfüllen.
    
    Beispiel:
    
    | Wenn Ihre Site Folgendes aufweist | und mit der Standardzeit multipliziert wird, ergibt sich die | Kapazität für tägliche Aufträge |
    | --- | --- | --- |
    | 10 Creator-Lizenzen | 8 Stunden | Bis zu **80 Stunden/Tag** |
    | 50 Creator-Lizenzen | 8 Stunden | Bis zu **400 Stunden/Tag** |
    
    Die tägliche Auftragskapazität wird täglich um 24:00:00 UTC (koordinierte Universelle Zeit) zurückgesetzt.
    
    #### Über Extraktaktualisierungen
    
    Zu den Aktualisierungsaufträgen, die für die tägliche Auftragskapazität angerechnet werden, gehören vollständige und inkrementelle Aktualisierungen und die Erstellung von Extrakten, die durch geplante Aktualisierungen, manuelle Aktualisierungen sowie bestimmte Befehlszeilen- oder API-Aufrufe initiiert werden können.
    
    **Hinweise:**
    
    - Solange in der täglichen Aktualisierungskapazität Ihrer Site noch Zeit übrig ist, wird ein Aktualisierungsauftrag gestartet.
    - Site-Administratoren erhalten E-Mail-Benachrichtigungen, wenn eine Site 70, 90 und 100 % ihrer täglichen Aktualisierungskapazität erreicht.
    - Wenn eine Site ihre tägliche Kapazität für Aktualisierungen ausreizt, werden künftige Extraktaktualisierungen abgebrochen und E-Mail-Benachrichtigungen an die Inhaltsbesitzer gesendet, in denen sie über den Aktualisierungsabbruch informiert werden.
- **Auftragslaufzeit:** Für jeden Extraktaktualisierungsauftrag gilt eine maximale Laufzeit von zwei Stunden (120 Minuten oder 7.200 Sekunden).Erreicht ein Aktualisierungsauftrag seine maximale Laufzeit, wird ein Zeitüberschreitungsfehler angezeigt.Weitere Informationen zu dem Fehler und den Möglichkeiten, wie Sie Extrakte bearbeiten können, damit Aktualisierungsaufträge innerhalb der Laufzeitkapazität abgeschlossen werden, finden Sie unter [Zeitüberschreitungslimit für Extraktaktualisierungen](https://help.tableau.com/current/online/de-de/schedule_add.htm#timeout).
- **Speicherbelegung für Aktualisierungen:** Eine Site kann maximal 20 GB Speicher belegen, um einen Extrakt zu aktualisieren.Die zum Aktualisieren von Extrakten erforderliche Speichergröße kann je nach Größe des Extrakts und anderen Faktoren variieren.

#### Tipps zur Optimierung der Kapazität für Extraktaktualisierungen

Wenn Sie eine extraktlastige Umgebung verwalten, empfiehlt Tableau, einige Best Practices zu befolgen, um Ihre Kapazität für Extraktaktualisierungen so effizient wie möglich zu nutzen.

- **Beenden Sie Aktualisierungen nicht verwendeter Extrakte**.Eine der besten Möglichkeiten, Kapazitäten für Ihre Site frei zu machen, besteht darin, automatische Aktualisierungen zu stoppen, entweder durch Zeitpläne in Tableau Cloud oder durch Skripte von Extrakten, die nicht genutzt werden.Weitere Informationen zum Löschen eines Aktualisierungszeitplans finden Sie unter [Verwalten von Aufgaben](https://help.tableau.com/current/online/de-de/task.htm).
- **Reduzieren Sie die Aktualisierungshäufigkeit**.Eine weitere Methode zum Zurückgewinnen von Kapazität für Ihre Site besteht darin, die Häufigkeit von Extraktaktualisierungen zu reduzieren.Anstatt sie beispielsweise stündlich zu aktualisieren, sollten Sie Extrakte täglich oder nur während der Geschäftszeiten aktualisieren, wenn frische Daten am nützlichsten sind.Weitere Informationen zum Ändern eines Aktualisierungszeitplans finden Sie unter [Verwalten von Aufgaben](https://help.tableau.com/current/online/de-de/task.htm).
- **Verwenden Sie inkrementelle Aktualisierungen anstelle vollständiger Aktualisierungen**.Um die Zeit zu verkürzen, die ein Extrakt für die Aktualisierung benötigt, sollten Sie eine inkrementelle Aktualisierung des Extrakts anstelle einer vollständigen Aktualisierung in Betracht ziehen.Weitere Informationen finden Sie unter [Planen von Aktualisierungen in Tableau Cloud](https://help.tableau.com/current/online/de-de/schedule_add.htm).
    
    **Hinweis:** Der Wechsel von einer vollständigen zu einer inkrementellen Aktualisierung kann in Tableau Cloud nur dann vorgenommen werden, wenn der Extrakt für inkrementelle Aktualisierung in Tableau Desktop konfiguriert wurde, bevor der Extrakt veröffentlicht wurde.Weitere Informationen zu inkrementellen Aktualisierungen finden Sie unter [Konfigurieren einer inkrementellen Extraktaktualisierung](https://help.tableau.com/current/pro/desktop/de-de/extracting_refresh.htm#incremental) in der Tableau-Benutzerhilfe.
- **Verwenden Sie Direktverbindungen anstelle von Extraktverbindungen**.Für Ansichten, Dashboards und Arbeitsmappen, deren Daten häufig aktualisiert werden müssen, sollten Sie die Datenquelle so einrichten, dass eine Direktverbindung anstelle einer Extraktverbindung verwendet wird.
- **Optimieren Sie die Daten im Extrakt**.Die Verbesserung der Leistung eines Extrakts kann auch dazu beitragen, die Zeit zu reduzieren, die die Aktualisierung eines Extrakts in Anspruch nimmt.Es gibt eine Reihe von Änderungen, die Sie an den Daten des Extrakts vornehmen können, um dessen Gesamtleistung zu verbessern (z. B. das Entfernen nicht verwendeter Felder, die Verwendung von Filtern zum Entfernen nicht verwendeter Zeilen, das Ändern von Datumsbereichen usw.).

### Abonnements – Laufzeit und E-Mail-Größe

Eine Site verfügt über eine festgelegte Kapazität für die Abonnementlaufzeit und die E-Mail-Größe.

- **Auftragslaufzeit:** Jeder Abonnementauftrag hat eine maximale Laufzeit von 30 Minuten (1.800 Sekunden).
- **E-Mail-Größe:** Eine Abonnement-E-Mail darf maximal 2 MB groß sein.

### Schemas – Benutzeranforderungen, Täglich, Laufzeit und Speicherbelegung

Eine Site verfügt über eine festgelegte Kapazität für Schemabenutzeranforderungen, Laufzeit und Speicherbelegung.

- **Benutzeranforderungsrate:** Jeder Benutzer kann jeweils maximal 4 aktive Sitzungen zur Schema-Webbearbeitung haben.Wenn weitere Sitzungen geöffnet werden, wird die älteste Sitzung geschlossen.
- **Tägliche Aufträge:** Benutzer können Schemas für bis zu 24 Stunden pro Tag pro Ressourcenblock ausführen.Jeder Ressourcenblock repräsentiert die Anzahl von parallelen Schemaaufträgen, die gleichzeitig auf der Site ausgeführt werden können.Es ist möglich, Kapazitäten für parallele Schemaaufträge zu erwerben.Weitere Informationen finden Sie unter [Ressourcenblöcke](https://help.tableau.com/current/online/de-de/to_resource_blocks.htm).Weitere Informationen darüber, wie die Schemakapazität gemessen wird, finden Sie unter [Gleichzeitige Schemas](https://help.tableau.com/current/online/de-de/cloud_manager_capacity.htm#flows).
- **Laufzeit des Auftrags**: Zusätzlich zum täglichen Site-Kontingent ist die Laufzeit für jeden einzelnen, individuellen Schemaauftrag auf maximal 6 Stunden gedeckelt.Wenn eine einzelne Schemaausführung diesen 6-Stunden-Schwellenwert überschreitet, verursacht der Auftrag automatisch eine Zeitüberschreitung und schlägt fehl.
- **Schemaspeichernutzung:** Eine Site kann nicht mehr als 19,5 GB an Speicher für einen Schemaauftrag verwenden.

### Visualisierungen – Zeitüberschreitung, Anforderungsrate, Speicherbelegung

Eine Site verfügt über eine bestimmte Kapazität zum Abfragen einzelner Visualisierungen, die auch als Ansichten bezeichnet werden.Weitere Informationen zu den einzelnen Typen von Kapazitäten finden Sie unten.

- **Leerlauf-Timeout:** Wenn der Benutzer 120 Minuten lang nicht mit einer Ansicht interagiert oder diese bearbeitet hat, muss der Benutzer die Ansicht oder den gespeicherten Entwurf neu laden (z. B. die Seite aktualisieren oder auf die Schaltfläche Wieder verbinden klicken, wenn ein Banner angezeigt wird), um damit wieder interagieren zu können.
- **Benutzeranfragerate:** Jeder Benutzer einer Site kann bis zu 600 Anfragen pro Stunde stellen, um Ansichten zu laden und zu aktualisieren.Wenn diese Kapazität erreicht ist, ist es dem Benutzer nicht mehr möglich, die Ansicht zu bedienen, zu bearbeiten und zu speichern.Nach einer Stunde kann die Ansicht aktualisiert und neue Ansichten geladen werden.
    
    **Hinweise:**
    
    - Wenn die kumulierte Anzahl der Benutzeranfragen die Anfragerate auf Site-Ebene überschreitet, ist es Benutzer nicht mehr möglich, mit Ansichten interagieren, diese bearbeiten und speichern.
    - Während die benutzerspezifische Anfragerate für alle Lizenztypen gilt, fügt das kapazitätsbasierte Modell eine mandantenweite Anfrageratenkapazität hinzu, die in Tableau Cloud Manager (TCM) konfiguriert werden kann.Weitere Informationen finden Sie unter [Visualisierungen](https://help.tableau.com/current/online/de-de/cloud_manager_capacity.htm#visualizations).
- **Größe der Arbeitsspeicherauslastung für die Abfrage:** Eine Site kann maximal 40 GB Arbeitsspeicher verwenden, um eine Ansicht abzufragen, die eine Extraktdatenquelle verwendet.Wie viel Speicher zum Abfragen einer Ansicht benötigt wird, kann variieren, je nach dem wie komplex Tableau die Daten umarbeiten muss, um die Markierungen in der Ansicht zu generieren.

Ansichten, die Kapazitäten dieser Typen überschreiten, werden möglicherweise abgebrochen, um sicherzustellen, dass genügend Systemressourcen verfügbar sind, damit andere Ansichten auf der Site geladen werden können.

#### Tipps zur Optimierung der Visualisierungskapazität

Ansichten, die die Visualisierungskapazität übersteigen, können darauf hinweisen, dass die Abfragen, die Tableau ausführen muss, um die Ansicht zu generieren, zu komplex sein könnten.In solchen Fällen können Sie die folgenden Tipps verwenden, um Abfragen zu optimieren und so die Zeit zu minimieren, die zum Laden von Ansichten in Tableau Cloud benötigt wird.Die meisten Tipps erfordern, dass Sie die Datenquelle oder Arbeitsmappe bearbeiten und in Tableau Cloud erneut veröffentlichen, damit die Änderungen wirksam werden.

Weitere Informationen finden Sie in der Tableau-Hilfe im Thema zur [Arbeitsmappenleistung](https://help.tableau.com/current/pro/desktop/de-de/performance_tips.htm).

- **Verwenden von Datenquellenfiltern**: Wenn Sie einer Datenquelle einen Filter hinzufügen, reduzieren Sie das zu generierende Datenvolumen in der Ansicht.Durch die Reduzierung des Datenvolumens können die Ladezeiten von Ansichten minimiert werden.Weitere Informationen finden Sie unter [Filtern von Daten aus Datenquellen](https://help.tableau.com/current/pro/desktop/de-de/filtering_datasource.htm) in der Tableau-Hilfe.
- **Verwenden von Kontextfiltern**: Ähnlich wie bei Datenquellenfiltern reduzieren Kontextfilter die Daten in der Datenquelle, jedoch auf Blattebene.Kontextfilter arbeiten unabhängig von anderen Filtern und können das Datenvolumen, das in der Ansicht generiert werden muss, erheblich reduzieren.Durch die Reduzierung des Datenvolumens können die Ladezeiten von Ansichten minimiert werden.Weitere Informationen finden Sie in der Tableau-Hilfe unter [Verbessern der Ansichtsleistung mit Kontextdateien](https://help.tableau.com/current/pro/desktop/de-de/filtering_context.htm).
- **Verkürzen von Datumsbereichen**: In der Regel beanspruchen Datumsangaben mehr Rechenleistung als andere Datentypen (wie Zahlen und boolesche Werte).Wenn die Ansicht Datumsfilter enthält, können Sie die Datumsbereiche oder die Anzahl der Datumsangaben reduzieren, die generiert werden müssen, um die Ladezeiten von Ansichten zu minimieren.
- **Reduzieren von Markierungen**: Da Tableau die Markierungen berechnen muss, um die Ansicht zu generieren, kann sich die Anzahl Markierungen darauf auswirken, wie schnell die Ansicht geladen werden kann.Es gibt mehrere Möglichkeiten, Markierungen zu reduzieren, zum Beispiel die Verwendung einiger der oben aufgeführten Filter oder die Verwendung von Sätzen zum Filtern, benutzerdefinierte SQL zum Aggregieren von Daten und vieles mehr.Weitere Informationen finden Sie unter [Reduzieren der Anzahl der Markierungen in der Ansicht](https://help.tableau.com/current/pro/desktop/de-de/perf_visualization.htm#reduce-the-number-of-marks-on-the-view).

### Zusätzliche API- und Befehlszeilenaufrufe

Eine Site verfügt über eine designierte Kapazität für API- und Befehlszeilenaufrufe.Die Site wird mit Kapazitäten für Folgendes ausgestattet:

- **[Auftrag abfragen](https://help.tableau.com/current/api/rest_api/de-de/REST/rest_api_ref.htm#query_job) und [Auftrag abbrechen](https://help.tableau.com/current/api/rest_api/de-de/REST/rest_api_ref.htm#cancel_job) (Tableau-REST API) und [Tableau Client (Python)-Bibliothek](https://tableau.github.io/server-client-python/docs/):** Eine Site lässt in einem Zeitraum von 24 Stunden insgesamt 20.000 Aufrufe zu.
- [Benutzer auf Site abrufen](https://help.tableau.com/current/api/rest_api/de-de/REST/rest_api_ref_users_and_groups.htm#get_users_on_site) **(Tableau-REST API):** Eine Site lässt 5.000 Aufrufe pro Minute zu.
- [Benutzer aus Site entfernen](https://help.tableau.com/current/api/rest_api/de-de/REST/rest_api_ref_users_and_groups.htm#remove_user_from_site) **(Tableau- REST API):** Eine Site lässt 1.600 Aufrufe pro Minute zu.

**Hinweis:** Wenn die Anzahl an Aufrufen die oben aufgeführten Kapazitäten von Befehlszeilen- oder API-Aufrufen überschreitet, wird einer der folgenden Fehler angezeigt: _Unbekannt 429_ oder _ApiCallError: 429000: Zu viele Anfragen – Zu viele Anfragen für <Auftragstyp> ‘api.rest.refresh\_extracts’.Versuchen Sie es nach 146 Sekunde(n) erneut_.

## Überwachen der Kapazität

Für Site-Administratoren gibt es einige Funktionen, die Sie verwenden können, um die Kapazität Ihrer Site zu überwachen.

### Administrator-Tools

Es gibt verschiedene Administrator-Tools, mit denen Sie verschiedene Typen von Aktivitäten auf Ihrer Site überwachen können.Wie viel Kapazitäten die einzelnen Features in Anspruch nehmen, finden Sie weiter unten aufgeführt.

- **Speicher:** Sie können die Speicherkapazität Ihrer Site überwachen und überprüfen, welche Arbeitsmappen, Datenquellen und Schemas den meisten Speicherplatz auf Ihrer Site belegen, indem Sie in „Erkenntnisse für Admins“ das Dashboard „Statistiken zur Speicherplatznutzung“ verwenden.Wählen Sie Erkunden > Erkenntnisse für Admins > „Erkenntnisse für Admins“-Starter > Statistiken zur Speicherplatznutzung.
    
    Weitere Informationen zu „Erkenntnisse für Admins“ finden Sie unter [Verwenden von „Erkenntnisse für Admins“ für das Erstellen benutzerdefinierter Ansichten](https://help.tableau.com/current/online/de-de/adminview_insights.htm).
- **Schemata:** Sie können die Leistung von Schemaausführungen überwachen.Wählen Sie Site-Status > Schema-Leistungschronik aus.Klicken Sie im Dashboard unter Schemaverlauf auf eine Markierung, um Details zu dem Schemaauftrag anzuzeigen.
    
    Weitere Informationen zu dieser Verwaltungsansicht finden Sie unter [Verwaltungsansichten für Schemata](https://help.tableau.com/current/online/de-de/prep_conductor_admin_views.htm).
- **Metriken:** Sie können die Metriken Ihrer Site überwachen, indem Sie die Verwaltungsansicht "Hintergrundaufgaben für Nicht-Extrakte" verwenden.Wählen Sie Site-Status > Hintergrundaufgaben für Nicht-Extrakte aus, und aktivieren Sie dann im Filter-Dropdown-Menü Aufgaben das Kontrollkästchen Alle Metriken in einer Ansicht aktualisieren.
    
    Weitere Informationen zu dieser Verwaltungsansicht finden Sie unter [Hintergrundaufgaben für Nicht-Extrakte](https://help.tableau.com/current/online/de-de/adminview_backgrnd_nonextract.htm).

### Aktivitätsprotokolle

Für Sites mit dem Advanced Management-Add-on können Sie das Aktivitätsprotokoll verwenden, um Ereignisdaten zu erfassen und bestimmte Aktionen wie Ladezeiten zu verfolgen, die sich auf Ihre Visualisierungs- und Auftragskapazität auswirken.

Weitere Information dazu finden Sie unter [Aktivitätsprotokoll](https://help.tableau.com/current/online/de-de/activity_log_overview.htm).