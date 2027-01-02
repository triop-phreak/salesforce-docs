---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9c3309a487d9835e62840381d44e2ec92fa380bc54a273767f371edbd763bd2b
title: ManagedContentPublishedUrl DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-managedcontentpublishedurl_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-managedcontentpublishedurl_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4df3713f27702e135f92dfed458fbac253374d9e7237e48423cc402786948d32
products:
  - Data 360
---
# ManagedContentPublishedUrl DLO Mappings

The ManagedContentPublishedUrl object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for ManagedContentPublishedUrl](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/ManagedContentPublishedUrl_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the WebsitePublication DMO Object
The ManagedContentPublishedUrl DLO is mapped to the [WebsitePublication DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-websitepublicationdmo-dmo.md).


![Mapping diagram for ManagedContentPublishedUrl DLO to WebsitePublication DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/ManagedContentPublishedUrl_to_WebsitePublicationDmo_def_v3.svg '{"class": "image-lg"}')
* The ManagedContentPublishedUrl DLO field **AssociatedCampaignId** maps to the WebsitePublication DMO Object **CampaignId** field.
* The ManagedContentPublishedUrl DLO field **DataSourceObject** maps to the WebsitePublication DMO Object **DataSourceObjectId** field.
* The ManagedContentPublishedUrl DLO field **DataSource** maps to the WebsitePublication DMO Object **DataSourceId** field.
* The ManagedContentPublishedUrl DLO field **Id** maps to the WebsitePublication DMO Object **Id** field.
* The ManagedContentPublishedUrl DLO field **ManagedContentId** maps to the WebsitePublication DMO Object **DigitalContentId** field.
* The ManagedContentPublishedUrl DLO field **Name** maps to the WebsitePublication DMO Object **NameInterfaceField** field.
