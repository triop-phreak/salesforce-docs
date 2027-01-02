---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7504307428727cd5917d438ad57af2d98ed5f882e251d7b7b10984cf2b9de9ee
title: ContentVersion DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-contentversion_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-contentversion_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 66164de77e26a6e153957a648ddf27c682c153086098d9d0797a589c4e158ba2
products:
  - Data 360
---
# ContentVersion DLO Mappings

The ContentVersion object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for ContentVersion](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/ContentVersion_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the ContentDocumentVersion DMO Object
The ContentVersion DLO is mapped to the [ContentDocumentVersion DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-contentdocumentversiondmo-dmo.md).


![Mapping diagram for ContentVersion DLO to ContentDocumentVersion DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/ContentVersion_to_ContentDocumentVersionDmo_def_v3.svg '{"class": "image-lg"}')
* The ContentVersion DLO field **ContentDocumentId** maps to the ContentDocumentVersion DMO Object **ContentDocumentId** field.
* The ContentVersion DLO field **ContentSize** maps to the ContentDocumentVersion DMO Object **ContentSizeNumber** field.
* The ContentVersion DLO field **CreatedDate** maps to the ContentDocumentVersion DMO Object **CreatedDate** field.
* The ContentVersion DLO field **DataSource** maps to the ContentDocumentVersion DMO Object **DataSourceId** field.
* The ContentVersion DLO field **DataSourceObject** maps to the ContentDocumentVersion DMO Object **DataSourceObjectId** field.
* The ContentVersion DLO field **Description** maps to the ContentDocumentVersion DMO Object **Description** field.
* The ContentVersion DLO field **FileExtension** maps to the ContentDocumentVersion DMO Object **FileExtensionName** field.
* The ContentVersion DLO field **FileType** maps to the ContentDocumentVersion DMO Object **FileType** field.
* The ContentVersion DLO field **Id** maps to the ContentDocumentVersion DMO Object **Id** field.
* The ContentVersion DLO field **LastModifiedDate** maps to the ContentDocumentVersion DMO Object **LastModifiedDate** field.
* The ContentVersion DLO field **OwnerId** maps to the ContentDocumentVersion DMO Object **OwnerId** field.
* The ContentVersion DLO field **SystemModstamp** maps to the ContentDocumentVersion DMO Object **SystemModstamp** field.
* The ContentVersion DLO field **Title** maps to the ContentDocumentVersion DMO Object **Title** field.
* The ContentVersion DLO field **VersionData** maps to the ContentDocumentVersion DMO Object **VersionDataText** field.
* The ContentVersion DLO field **VersionDataUrl** maps to the ContentDocumentVersion DMO Object **VersionDataUrl** field.
* The ContentVersion DLO field **VersionNumber** maps to the ContentDocumentVersion DMO Object **VersionNumber** field.
