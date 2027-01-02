---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 11dd5bf0586f88b9af7f5557eb0c58a1a11de5c071122ea83e4c061e5579d935
title: AccountContactRelation DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-accountcontactrelation_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-accountcontactrelation_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 73d2151eedd8cc26227b429930644d725bb69baf0ecce07daefcf8a07f835733
products:
  - Data 360
---
# AccountContactRelation DLO Mappings

The AccountContactRelation object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for AccountContactRelation](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/AccountContactRelation_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the AccountContact DMO Object
The AccountContactRelation DLO is mapped to the [AccountContact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-accountcontactdmo-dmo.md).


![Mapping diagram for AccountContactRelation DLO to AccountContact DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/AccountContactRelation_to_AccountContactDmo_def_v3.svg '{"class": "image-lg"}')
* The AccountContactRelation DLO field **AccountId** maps to the AccountContact DMO Object **AccountId** field.
* The AccountContactRelation DLO field **ContactId** maps to the AccountContact DMO Object **IndividualId** field.
* The AccountContactRelation DLO field **CreatedDate** maps to the AccountContact DMO Object **CreatedDate** field.
* The AccountContactRelation DLO field **DataSource** maps to the AccountContact DMO Object **DataSourceId** field.
* The AccountContactRelation DLO field **DataSourceObject** maps to the AccountContact DMO Object **DataSourceObjectId** field.
* The AccountContactRelation DLO field **Id** maps to the AccountContact DMO Object **Id** field.
* The AccountContactRelation DLO field **Mapped_Is_Active** maps to the AccountContact DMO Object **IsActive** field.
* The AccountContactRelation DLO field **Mapped_Is_Direct** maps to the AccountContact DMO Object **IsDirect** field.
* The AccountContactRelation DLO field **Mapped_Is_Included_In_Group** maps to the AccountContact DMO Object **IsIncludedInGroup** field.
* The AccountContactRelation DLO field **LastModifiedDate** maps to the AccountContact DMO Object **LastModifiedDate** field.
* The AccountContactRelation DLO field **Mapped_End_Date** maps to the AccountContact DMO Object **EffectiveEndDate** field.
* The AccountContactRelation DLO field **Mapped_Start_Date** maps to the AccountContact DMO Object **EffectiveStartDate** field.
* The AccountContactRelation DLO field **Mapped_Is_Primary_Group** maps to the AccountContact DMO Object **IsPrimaryGroup** field.
* The AccountContactRelation DLO field **Mapped_Is_Primary_Member** maps to the AccountContact DMO Object **IsPrimaryMember** field.
