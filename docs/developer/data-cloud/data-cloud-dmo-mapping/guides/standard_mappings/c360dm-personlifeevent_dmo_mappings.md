---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7b93834b13542e466f0923d493143b5ab46e2ded8417ed21922e65491d3f8292
title: PersonLifeEvent DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-personlifeevent_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-personlifeevent_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5c9b40a78bf03aae1e7022c633c584595adea2900685c596acbf38b1c4b5263e
products:
  - Data 360
---
# PersonLifeEvent DLO Mappings

The PersonLifeEvent object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for PersonLifeEvent](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/PersonLifeEvent_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the PersonLifeEvent DMO Object
The PersonLifeEvent DLO is mapped to the [PersonLifeEvent DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-personlifeeventdmo-dmo.md).


![Mapping diagram for PersonLifeEvent DLO to PersonLifeEvent DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/PersonLifeEvent_to_PersonLifeEventDmo_def_v3.svg '{"class": "image-lg"}')
* The PersonLifeEvent DLO field **DataSourceObject** maps to the PersonLifeEvent DMO Object **DataSourceObjectId** field.
* The PersonLifeEvent DLO field **DataSource** maps to the PersonLifeEvent DMO Object **DataSourceId** field.
* The PersonLifeEvent DLO field **EventDate** maps to the PersonLifeEvent DMO Object **PersonLifeEventDateTime** field.
* The PersonLifeEvent DLO field **EventType** maps to the PersonLifeEvent DMO Object **PersonLifeEventType** field.
* The PersonLifeEvent DLO field **ExpirationDate** maps to the PersonLifeEvent DMO Object **EventExpiryDate** field.
* The PersonLifeEvent DLO field **Id** maps to the PersonLifeEvent DMO Object **Id** field.
* The PersonLifeEvent DLO field **IsExpired** maps to the PersonLifeEvent DMO Object **IsEventExpired** field.
* The PersonLifeEvent DLO field **Mapped_Is_Tentative** maps to the PersonLifeEvent DMO Object **IsTentative** field.
* The PersonLifeEvent DLO field **PrimaryPersonId** maps to the PersonLifeEvent DMO Object **IndividualId** field.
* The PersonLifeEvent DLO field **EventDescription** maps to the PersonLifeEvent DMO Object **Description** field.
* The PersonLifeEvent DLO field **ExpirationDescription** maps to the PersonLifeEvent DMO Object **ExpirationDescription** field.
* The PersonLifeEvent DLO field **RelatedPersonId** maps to the PersonLifeEvent DMO Object **IndividualId** field.
