---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4cbf02640dd7f9c6f205a7de6b76787d9d4b77536e0b37c9ae6f4a83c986712a
title: Ingest Content from Specific Folders in Google Drive and SharePoint
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_cdp_2026_winter_folder_level_ingestion.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_winter_folder_level_ingestion.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 429080887e166aa76ef2ff74e48473bcd8b233e1d1f0ff2612e95268395c3f86
description: Select specific folders in Google Drive and Microsoft SharePoint when you ingest unstructured content into Data 360. Previously, you ingested a whole shared drive or site. Now you ingest only the folders you need, so your search results draw on relevant content.
products:
  - Cross Cloud
release: "264"
---
# Ingest Content from Specific Folders in Google Drive and SharePoint

Select specific folders in Google Drive and Microsoft SharePoint when you ingest unstructured content into Data 360. Previously, you ingested a whole shared drive or site. Now you ingest only the folders you need, so your search results draw on relevant content.

**Where:** This change applies to Data 360 in Developer, Enterprise, Performance, and Unlimited editions.

**When:** This functionality is available in December 2026.

**How:** In Data 360, create an unstructured data lake object from Google Drive or Microsoft SharePoint.

- For Google Drive, enter the shared drive ID and optionally the folder ID.
- For SharePoint documents, add the site ID and paste a share URL copied from the target folder. For Site Pages or Site Assets, select a library and optionally enter the folder's relative path. To ingest from both libraries, create a separate data lake object for each.

#### See Also

- [_Salesforce Developers_: Create a Google Drive Unstructured Data Lake Object](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-googledrive-unstructured-udlo.html)
- [_Salesforce Developers_: Create a Microsoft SharePoint Unstructured (Documents) Data Lake Object](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-microsoftsharepoint-udlo.html)
- [_Salesforce Developers_: Create a Microsoft SharePoint Unstructured (Site Pages & Site Assets) Data Lake Object](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-microsoftsharepoint-spsa-udlo.html)