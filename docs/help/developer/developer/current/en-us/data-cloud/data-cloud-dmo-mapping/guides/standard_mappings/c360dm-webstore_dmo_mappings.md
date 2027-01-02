---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d0f14c305182c0ecb7fa1be1175b77d0dcb21f955a96ff625e1276dfca0f44b9
title: WebStore DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-webstore_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-webstore_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 66696d67f480ed105290b21778ad0e7b9e6d0ad3bbfae1ec544bcdc360d136de
products:
  - Data 360
---
# WebStore DLO Mappings

The WebStore object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for WebStore](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/WebStore_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the WebStore DMO Object
The WebStore DLO is mapped to the [WebStore DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-webstoredmo-dmo.md).


![Mapping diagram for WebStore DLO to WebStore DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/WebStore_to_WebStoreDmo_def_v3.svg '{"class": "image-lg"}')
* The WebStore DLO field **SupportedLanguages** maps to the WebStore DMO Object **SupportedLanguagesText** field.
* The WebStore DLO field **DataSource** maps to the WebStore DMO Object **DataSourceId** field.
* The WebStore DLO field **Description** maps to the WebStore DMO Object **Description** field.
* The WebStore DLO field **DataSourceObject** maps to the WebStore DMO Object **DataSourceObjectId** field.
* The WebStore DLO field **Name** maps to the WebStore DMO Object **NameInterfaceField** field.
* The WebStore DLO field **Id** maps to the WebStore DMO Object **Id** field.
* The WebStore DLO field **OptionsGuestBrowsingEnabled** maps to the WebStore DMO Object **IsGuestBrowsingEnabled** field.
* The WebStore DLO field **Type** maps to the WebStore DMO Object **WebStoreType** field.
* The WebStore DLO field **DefaultLanguage** maps to the WebStore DMO Object **DefaultLanguage** field.
