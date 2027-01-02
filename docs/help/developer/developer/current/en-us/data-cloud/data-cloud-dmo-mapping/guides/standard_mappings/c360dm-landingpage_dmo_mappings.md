---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e4af5652a864f82301f3ccb16b94f7d2950a833447a40f9df07dccc0dbd5f668
title: LandingPage DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-landingpage_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-landingpage_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 03df9ae01a5f10432385128a0736f8c2d0a54c8944d8da637c4cdd2c6f07b584
products:
  - Data 360
---
# LandingPage DLO Mappings

The LandingPage object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for LandingPage](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/LandingPage_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the WebsitePublication DMO Object
The LandingPage DLO is mapped to the [WebsitePublication DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-websitepublicationdmo-dmo.md).


![Mapping diagram for LandingPage DLO to WebsitePublication DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/LandingPage_to_WebsitePublicationDmo_def_v3.svg '{"class": "image-lg"}')
* The LandingPage DLO field **CampaignId** maps to the WebsitePublication DMO Object **CampaignId** field.
* The LandingPage DLO field **Id** maps to the WebsitePublication DMO Object **DigitalContentId** field.
* The LandingPage DLO field **Id** maps to the WebsitePublication DMO Object **Id** field.
* The LandingPage DLO field **Name** maps to the WebsitePublication DMO Object **NameInterfaceField** field.
* The LandingPage DLO field **DataSource** maps to the WebsitePublication DMO Object **DataSourceId** field.
* The LandingPage DLO field **DataSourceObject** maps to the WebsitePublication DMO Object **DataSourceObjectId** field.

## Mappings to the DigitalContent DMO Object
The LandingPage DLO is mapped to the [DigitalContent DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-digitalcontentdmo-dmo.md).


![Mapping diagram for LandingPage DLO to DigitalContent DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/LandingPage_to_DigitalContentDmo_def_v3.svg '{"class": "image-lg"}')
* The LandingPage DLO field **Content_Type** maps to the DigitalContent DMO Object **DigitalContentType** field.
* The LandingPage DLO field **Id** maps to the DigitalContent DMO Object **Id** field.
* The LandingPage DLO field **Name** maps to the DigitalContent DMO Object **NameInterfaceField** field.
* The LandingPage DLO field **DataSource** maps to the DigitalContent DMO Object **DataSourceId** field.
* The LandingPage DLO field **DataSourceObject** maps to the DigitalContent DMO Object **DataSourceObjectId** field.
