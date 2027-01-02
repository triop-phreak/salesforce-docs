---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0600f32198ccef816b27fa04e8c5f4e883e3c585070b790233f0a26468c6f102
title: Tableau Catalog aktivieren
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/dm_catalog_enable.md
canonical_url: https://help.tableau.com/current/online/de-de/dm_catalog_enable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2bb247b92f05418d4fe67cfc7976db0dc7a99da3475ffe4f275cb8d74b02a782
description: Enable Tableau Catalog to discover and index content and metadata on your site.
products:
  - Tableau Cloud
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Tableau Catalog aktivieren

[Tableau Catalog](https://help.tableau.com/current/online/de-de/dm_catalog_overview.htm) erkundet und indiziert alle Inhalte in Ihrer Tableau Cloud-Site oder Ihrem Tableau Server, einschließlich Arbeitsmappen, Datenquellen, Tabellen, Metriken und Schemas.(Das alte Metrikfeature wurde im Februar 2024 für Tableau Cloud und in Tableau Server in der Version 2024.2 eingestellt. Weitere Informationen finden Sie unter [Erstellen von Metriken und Fehlerbehebung bei Metriken (veraltet)](https://help.tableau.com/current/online/de-de/metrics_create.htm).) Die Indizierung wird verwendet, um Informationen über den Inhalt oder Metadaten über das Schema und die Abstammung des Inhalts zu sammeln.Anhand der Metadaten identifiziert Catalog dann alle Datenbanken, Dateien und Tabellen, die von den Inhalten auf Ihrer Tableau Cloud-Site oder Ihrem Tableau Server verwendet werden.

Catalog ist mit der Datenmanagement\-Lizenz verfügbar.Weitere Informationen finden Sie unter [Über Datenmanagement](https://help.tableau.com/current/online/de-de/dm_overview.htm).

Zusätzlich zu Catalog können die Metadaten Ihrer Inhalte auch über die [Tableau-Metadaten-API](https://help.tableau.com/current/api/metadata_api/de-de/index.html) bzw. die REST API von Tableau mithilfe von [Metadatenmethoden](https://help.tableau.com/current/api/rest_api/de-de/REST/rest_api_ref_metadata.htm) abgerufen werden.

## Catalog in Tableau Cloud

Catalog wird automatisch aktiviert, wenn Ihre Tableau Cloud\-Site über Datenmanagement.

Wenn Sie Tableau Cloud Standard haben und eine Aktualisierung auf eine Edition durchführen, die Datenmanagement enthält, muss ein Site-Administrator Catalog ein Mal aktivieren:

1. Melden Sie sich mit Ihren Administrator-Anmeldeinformationen bei Tableau Cloud an.
2. Klicken Sie im linken Navigationsbereich auf Einstellungen.
3. Aktivieren Sie auf der Registerkarte Allgemein unter „Tableau Catalog“ das Kontrollkästchen Tableau Catalog aktivieren.

Wenn Ihre Tableau Cloud\-Site über Datenmanagement verfügt, werden die Inhalte, der auf Ihrer Tableau Cloud\-Site vorhanden ist, indiziert.Die Zeit, die benötigt wird, um den Inhalt zu indizieren, hängt von der Menge der vorhandenen Inhalte ab.Nachdem der Inhalt anfänglich indiziert wurde, überwacht Catalog neu veröffentlichte Inhalte und andere Änderungen an Assets und indiziert weiterhin im Hintergrund.

Wenn Ihre Site auf Standard herabgestuft wird, wird Catalog deaktiviert.

## Fehlerbehebung für Catalog

Bei der Verwendung von Catalog können folgende Probleme auftreten.

#### Nachrichten zu Zeitüberschreitungen und Überschreitungen der Knotenobergrenze

Um sicherzustellen, dass Catalog-Aufgaben, die eine große Anzahl von Ergebnissen zurückgeben müssen, nicht alle -Systemressourcen in Anspruch nehmen, implementiert Catalog Knotenobergrenzen und Zeitüberschreitungen.

- **Zeitüberschreitungsobergrenze**
    
    Wenn Aufgaben in Catalog die festgelegte Zeitüberschreitung erreichen, wird für Sie und Ihre Benutzer die folgende Meldung angezeigt:
    
    "_Teilergebnisse werden angezeigt, Anforderungszeitobergrenze überschritten.Versuchen Sie es später erneut._" oder TIME\_LIMIT\_EXCEEDED
- **Knotenobergrenze**
    
    Wenn Aufgaben in Catalog die Knotenobergrenze erreichen, wird für Sie und Ihre Benutzer die folgende Meldung angezeigt:
    
    NODE\_LIMIT\_EXCEEDED