---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f96346a4050b741c069a493b01a6bc1a2207050bb1675fa34b1747ea51b9e8f0
title: CommSubscription DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-commsubscription_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-commsubscription_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e6e59796d35ed818ec1f706975d10713892720e515fc12f1286051bb6e8ca92a
products:
  - Data 360
---
# CommSubscription DLO Mappings

The CommSubscription object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for CommSubscription](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/CommSubscription_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the CommunicationSubscription DMO Object
The CommSubscription DLO is mapped to the [CommunicationSubscription DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-communicationsubscriptiondmo-dmo.md).


![Mapping diagram for CommSubscription DLO to CommunicationSubscription DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/CommSubscription_to_CommunicationSubscriptionDmo_def_v3.svg '{"class": "image-lg"}')
* The CommSubscription DLO field **DataSource** maps to the CommunicationSubscription DMO Object **DataSourceId** field.
* The CommSubscription DLO field **DataSourceObject** maps to the CommunicationSubscription DMO Object **DataSourceObjectId** field.
* The CommSubscription DLO field **Id** maps to the CommunicationSubscription DMO Object **Id** field.
* The CommSubscription DLO field **Name** maps to the CommunicationSubscription DMO Object **NameInterfaceField** field.
