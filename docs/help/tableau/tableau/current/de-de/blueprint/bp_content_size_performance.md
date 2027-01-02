---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f74b874dfb57547cc5b5a84887629b03465c1fa8febe8e1db42e126b86dd7ef2
title: Inhaltsumfang und Leistung
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/blueprint/bp_content_size_performance.md
canonical_url: https://help.tableau.com/current/blueprint/de-de/bp_content_size_performance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b0969f23e3dd35bd1e34217828f325d1b95db4dd15913ed7b5c6930098cb3bd3
description: Blueprint guidance on managing workbook and data source size to protect Tableau performance.
---
[Zum Hauptinhalt springen](#main-content)

# Inhaltsumfang und Leistung

> [!TIP]
> 
> Dieser Inhalt ist Teil von Tableau Blueprint – einem Framework, mit dem Sie genauer unter die Lupe nehmen können, wie Ihr Unternehmen Daten nutzt, um mehr Nutzen daraus zu ziehen. Starten Sie zunächst mit unserer [Einschätzung](https://www.tableau.com/de-de/learn/webinars/tableaus-blueprint-self-assessment).

Für die Leistung in Tableau Server und Tableau Cloud sind im Prinzip alle zuständig, da die kumulierten Effekte langsamer Dashboards und lang andauernder Extraktaktualisierungen Auswirkungen auf das gesamte System haben können. Auf der Grundlage der definierten Leistungsschwellenwerte sollte versucht werden, die Leistung in Zusammenarbeit mit den Benutzern im Hinblick auf deren Anforderungen zu verbessern. Die folgenden Dashboards gehören zu den [Standardverwaltungsansichten](https://help.tableau.com/current/blueprint/de-de/bp_administrative_views.htm#default-administrative-views) von Tableau Server und Tableau Cloud. Um in Tableau Server oder Tableau Cloud auf Verwaltungsansichten zugreifen zu können, muss Ihre [Site-Rolle](https://help.tableau.com/current/server/de-de/users_site_roles.htm) entweder auf „Server-Administrator“ oder auf „Site-Admin Creator“ festgelegt sein.  

1. In welchem Umfang werden Arbeitsmappen und Datenquellen verteilt? (Wöchentlich)

![https://help.tableau.com/current/server/de-de/Img/adminview\_space.png](/tableau/current/de-de/blueprint/de-de/Img/bp_content_size_performance.png)

1. Nur Tableau Server: Wie lange dauert das Laden von Ansichten? (Wöchentlich) – Gibt es feste Anforderungen für Ladezeiten, um feststellen zu können, wann eine Arbeitsmappe zu langsam lädt? Ist ein Ausnahmeverfahren vorhanden?

![https://help.tableau.com/current/server/de-de/Img/adminview\_loadtime.png](/tableau/current/de-de/blueprint/de-de/Img/bp_content_size_performance_1.png)

1. Wie ist die Leistung von Extrakten? (Wöchentlich) – Prüfen Sie erfolgreiche und fehlgeschlagene Ausführungen von Extrakten und ob die Extraktaktualisierung längere Zeit in Anspruch nimmt.

![https://help.tableau.com/current/server/de-de/Img/adminview\_extract.png](/tableau/current/de-de/blueprint/de-de/Img/bp_content_size_performance_2.png)

1. Nur Tableau Cloud: Wie ist die Leistung von Bridge-Clients? (Wöchentlich)

![https://help.tableau.com/current/online/de-de/Img/adminview\_bridge\_extracts.png](/tableau/current/de-de/blueprint/de-de/Img/adminview_bridge_extracts.png)

1. Werden Abonnements rechtzeitig bereitgestellt? (Wöchentlich)

![https://help.tableau.com/current/server/de-de/Img/adminview\_nonextract.png](/tableau/current/de-de/blueprint/de-de/Img/bp_content_size_performance_3.png)

## Tableau-Beschleuniger (Tableau Accelerators)

[Tableau-Beschleuniger](https://help.tableau.com/current/pro/desktop/de-de/accelerators.htm) sind vordefinierte Dashboards, mit denen Sie sofort in die Datenanalyse einsteigen können. Zu unserer Sammlung von Beschleunigern gehören auch zwei Dashboards, mit denen Administratoren die Ladezeiten von Dashboards in großem Umfang verbessern können. Weitere Informationen finden Sie im [Tableau-Blog](https://www.tableau.com/de-de/blog/how-improve-dashboard-load-times-people-and-processes).  
  
Sie finden sämtliche Beschleuniger in [Tableau Exchange](https://exchange.tableau.com/de-DE) und in Tableau Desktop. Darüber hinaus können Sie Beschleuniger für das Erstellen einer Arbeitsmappe in Tableau Cloud auswählen.