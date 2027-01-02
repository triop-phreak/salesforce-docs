---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 707f22bf257c04f7c124e94243ba9e38f30302e2f2a088e231442774da9380da
title: MarketingLink DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-marketinglink_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-marketinglink_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 78d9d7d9a8ab33c0fe472c692b834f9b03dfd38fae4be141bbf473b011651bc2
products:
  - Data 360
---
# MarketingLink DLO Mappings

The MarketingLink object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for MarketingLink](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/MarketingLink_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the WebsitePublication DMO Object
The MarketingLink DLO is mapped to the [WebsitePublication DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-websitepublicationdmo-dmo.md).


![Mapping diagram for MarketingLink DLO to WebsitePublication DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/MarketingLink_to_WebsitePublicationDmo_def_v3.svg '{"class": "image-lg"}')
* The MarketingLink DLO field **CampaignId** maps to the WebsitePublication DMO Object **CampaignId** field.
* The MarketingLink DLO field **Id** maps to the WebsitePublication DMO Object **DigitalContentId** field.
* The MarketingLink DLO field **Id** maps to the WebsitePublication DMO Object **Id** field.
* The MarketingLink DLO field **Name** maps to the WebsitePublication DMO Object **NameInterfaceField** field.

## Mappings to the DigitalContent DMO Object
The MarketingLink DLO is mapped to the [DigitalContent DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-digitalcontentdmo-dmo.md).


![Mapping diagram for MarketingLink DLO to DigitalContent DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/MarketingLink_to_DigitalContentDmo_def_v3.svg '{"class": "image-lg"}')
* The MarketingLink DLO field **Content_Type** maps to the DigitalContent DMO Object **DigitalContentType** field.
* The MarketingLink DLO field **Id** maps to the DigitalContent DMO Object **Id** field.
* The MarketingLink DLO field **Name** maps to the DigitalContent DMO Object **NameInterfaceField** field.
