---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 92383680b5daff101ee3b5558c54462d7755c82f807f30d27e5d10fdd8b96298
title: Lizenzieren von Datenmanagement
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/dm_license.md
canonical_url: https://help.tableau.com/current/online/de-de/dm_license.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 18bdeb12456b5ae869ba2bec2962e34c8f75ecb3c13a0a33996c9a1d93501c75
description: Understand Data Management licensing, including Catalog, Prep Conductor, and virtual connections.
products:
  - Tableau Data Management
---
[Zum Hauptinhalt springen](#main-content)

# Lizenzieren von Datenmanagement

**Wichtig:** Ab dem 16. September 2024 ist das Datenmanagement nicht mehr als unabhängige Add-on-Option verfügbar. Datenmanagement-Funktionen sind nur verfügbar, wenn Sie Datenmanagement zuvor erworben haben oder wenn Sie bestimmte Lizenzeditionen erwerben: Tableau Enterprise, Tableau Cloud+, Tableau+ Bundle (für Tableau Cloud verfügbar), oder Tableau Enterprise oder Tableau Server+ (für Tableau Server verfügbar).

Datenmanagement beinhaltet Tableau Catalog, Tableau Prep Conductor, virtuelle Verbindungen und Datenrichtlinien.Es ist in den folgenden Editionen enthalten.

- **Tableau Server:** Enterprise, Server+
- **Tableau Cloud:** Enterprise, Cloud+, Tableau+ Bundle

Für weitere Informationen wenden Sie sich an Ihren Account Manager (oder rufen Sie die Seite mit den Tableau-[Preisen](https://www.tableau.com/de-de/pricing/teams-orgs) auf).

## Tableau Prep Conductor

Wenn Sie Enterprise-, Cloud+- oder Tableau+ Bundle-Lizenzen erwerben, wird Prep Conductor automatisch auf Ihrer Tableau Cloud-Site aktiviert.Weitere Informationen finden Sie unter [Aktivieren von Tableau Prep Conductor in Ihrer Tableau Cloud-Site](https://help.tableau.com/current/online/de-de/prep_conductor_configure_online.htm).

- Mindestens ein Ressourcenblock ist erforderlich, um Tableau Prep Conductor in Tableau Cloud zu verwenden.Für weitere Informationen zu Ressourcenblöcken, siehe [Ressourcenblöcke](https://help.tableau.com/current/online/de-de/to_resource_blocks.htm).
- Wenn Datenmanagement aktiv und aktiviert ist, können Sie Schemas in Tableau Server oder Tableau Cloud planen und überwachen.
- Wenn Datenmanagement entfernt oder deaktiviert wird oder wenn die Datenmanagement\-Lizenz abläuft, wird die Fähigkeit zum Planen von Schemas deaktiviert.
- Wenn Ihre Tableau Server- oder Tableau Cloud-Lizenz noch aktiv und gültig ist, können Sie die Schemas über die Tableau Server-REST API herunterladen.Für weitere Informationen, siehe [Ablaufmethoden](https://help.tableau.com/current/api/rest_api/de-de/REST/rest_api_ref_flow.htm).

## Tableau Catalog

Wenn Sie Enterprise-, Cloud+- oder Tableau+ Bundle-Lizenzen erwerben, wird Catalog automatisch aktiviert.Wenn Ihre Site von Standard aktualisiert wurde, muss ein Site-Administrator Catalog einmal aktivieren.Weitere Informationen finden Sie unter [Tableau Catalog aktivieren](https://help.tableau.com/current/online/de-de/dm_catalog_enable.htm).

Wenn Datenmanagement aktiv und aktiviert ist, können Sie Tableau Catalog verwenden, um Daten aufzufinden, Datenbestände zu kuratieren, Folgeanalysen durchzuführen und die Verzweigung der in Tableau-Inhalten verwendeten Daten zu verfolgen.

Wenn Datenmanagement entfernt oder deaktiviert wird oder wenn die Lizenz abläuft, werden Catalog-spezifische Informationen gelöscht, und der Zugriff auf die Metadaten-API wird entfernt.

## Virtuelle Verbindungen und Datenrichtlinien

Wenn Sie Enterprise-, Cloud+- oder Tableau+ Bundle-Lizenzen erwerben, werden virtuelle Verbindungen und Datenrichtlinien automatisch auf Ihrer Tableau Cloud-Site aktiviert.

- Wenn Datenmanagement aktiv und aktiviert ist, können Sie virtuelle Verbindungen verwenden, um gemeinsam nutzbare Ressourcen zu erstellen, die einen zentralen Zugriffspunkt auf Daten bieten.Sie können auch Datenrichtlinien erstellen, mit denen Sie Daten für Benutzer mit zentraler Sicherheit auf Zeilenebene filtern können.
- Wenn Datenmanagement entfernt oder deaktiviert wird oder wenn die Lizenz abläuft, bleiben die Informationen auf dem Server erhalten, sind aber nicht mehr zugreifbar.
- Wenn Datenmanagement reaktiviert wird, werden die Informationen auf dem Server wiederhergestellt und sind wieder zugreifbar.

## Andere Artikel in diesem Abschnitt