---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8a8478af902ff161a4460359227fc5cba8fbf3d2ddaf40621a04e2f69e457bcd
title: Accreditation DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-accreditation_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-accreditation_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fccd11fd688b8a2c51d93949c6bedda881c6108e195c63275084256348e02166
products:
  - Data 360
---
# Accreditation DLO Mappings

The Accreditation object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for Accreditation](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Accreditation_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the PartyAccreditation DMO Object
The Accreditation DLO is mapped to the [PartyAccreditation DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-partyaccreditationdmo-dmo.md).


![Mapping diagram for Accreditation DLO to PartyAccreditation DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Accreditation_to_PartyAccreditationDmo_def_v3.svg '{"class": "image-lg"}')
* The Accreditation DLO field **AccreditationRating** maps to the PartyAccreditation DMO Object **AccreditationRating** field.
* The Accreditation DLO field **AccreditingBody** maps to the PartyAccreditation DMO Object **AccreditingBody** field.
* The Accreditation DLO field **DataSourceObject** maps to the PartyAccreditation DMO Object **DataSourceObjectId** field.
* The Accreditation DLO field **DataSource** maps to the PartyAccreditation DMO Object **DataSourceId** field.
* The Accreditation DLO field **Id** maps to the PartyAccreditation DMO Object **Id** field.
* The Accreditation DLO field **Status** maps to the PartyAccreditation DMO Object **AccreditationStatus** field.
* The Accreditation DLO field **SubType** maps to the PartyAccreditation DMO Object **AccreditationSubType** field.
* The Accreditation DLO field **Type** maps to the PartyAccreditation DMO Object **AccreditationType** field.
