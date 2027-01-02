---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f7dc563866c30be90c7f72ec5988e7a33d19c982fddc1def6316a51490e2ec0e
title: MarketingForm DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-marketingform_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-marketingform_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9dd14b166b32c2c75baa7749d364e98b458de32bce5e63dfcddc70f88fc0c82f
products:
  - Data 360
---
# MarketingForm DLO Mappings

The MarketingForm object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for MarketingForm](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/MarketingForm_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the WebsitePublication DMO Object
The MarketingForm DLO is mapped to the [WebsitePublication DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-websitepublicationdmo-dmo.md).


![Mapping diagram for MarketingForm DLO to WebsitePublication DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/MarketingForm_to_WebsitePublicationDmo_def_v3.svg '{"class": "image-lg"}')
* The MarketingForm DLO field **CampaignId** maps to the WebsitePublication DMO Object **CampaignId** field.
* The MarketingForm DLO field **Id** maps to the WebsitePublication DMO Object **DigitalContentId** field.
* The MarketingForm DLO field **Id** maps to the WebsitePublication DMO Object **Id** field.
* The MarketingForm DLO field **Name** maps to the WebsitePublication DMO Object **NameInterfaceField** field.
* The MarketingForm DLO field **DataSource** maps to the WebsitePublication DMO Object **DataSourceId** field.
* The MarketingForm DLO field **DataSourceObject** maps to the WebsitePublication DMO Object **DataSourceObjectId** field.

## Mappings to the DigitalContent DMO Object
The MarketingForm DLO is mapped to the [DigitalContent DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-digitalcontentdmo-dmo.md).


![Mapping diagram for MarketingForm DLO to DigitalContent DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/MarketingForm_to_DigitalContentDmo_def_v3.svg '{"class": "image-lg"}')
* The MarketingForm DLO field **Content_Type** maps to the DigitalContent DMO Object **DigitalContentType** field.
* The MarketingForm DLO field **Id** maps to the DigitalContent DMO Object **Id** field.
* The MarketingForm DLO field **Name** maps to the DigitalContent DMO Object **NameInterfaceField** field.
* The MarketingForm DLO field **DataSource** maps to the DigitalContent DMO Object **DataSourceId** field.
* The MarketingForm DLO field **DataSourceObject** maps to the DigitalContent DMO Object **DataSourceObjectId** field.
