---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2e9eaa508dd08d986cd0aeafd120231b3ff723ee8dc665dadb69e2b4bfbf9bbc
title: AccountAccountRelation DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-accountaccountrelation_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-accountaccountrelation_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 597c56242a0eb8127a7d56e0f4dcefdef4673e244fd9a2471fdf055e8809d819
products:
  - Data 360
---
# AccountAccountRelation DLO Mappings

The AccountAccountRelation object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for AccountAccountRelation](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/AccountAccountRelation_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the AccountRelationship DMO Object
The AccountAccountRelation DLO is mapped to the [AccountRelationship DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-accountrelationshipdmo-dmo.md).


![Mapping diagram for AccountAccountRelation DLO to AccountRelationship DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/AccountAccountRelation_to_AccountRelationshipDmo_def_v3.svg '{"class": "image-lg"}')
* The AccountAccountRelation DLO field **AccountId** maps to the AccountRelationship DMO Object **AccountId** field.
* The AccountAccountRelation DLO field **DataSource** maps to the AccountRelationship DMO Object **DataSourceId** field.
* The AccountAccountRelation DLO field **DataSourceObject** maps to the AccountRelationship DMO Object **DataSourceObjectId** field.
* The AccountAccountRelation DLO field **HierarchyType** maps to the AccountRelationship DMO Object **HierarchyType** field.
* The AccountAccountRelation DLO field **Id** maps to the AccountRelationship DMO Object **Id** field.
* The AccountAccountRelation DLO field **IsActive** maps to the AccountRelationship DMO Object **IsActive** field.
* The AccountAccountRelation DLO field **Mapped_End_Date** maps to the AccountRelationship DMO Object **EffectiveEndDate** field.
* The AccountAccountRelation DLO field **Mapped_Start_Date** maps to the AccountRelationship DMO Object **EffectiveStartDate** field.
* The AccountAccountRelation DLO field **Name** maps to the AccountRelationship DMO Object **NameInterfaceField** field.
* The AccountAccountRelation DLO field **PartyRoleRelationId** maps to the AccountRelationship DMO Object **PartyRelationshipTypeId** field.
* The AccountAccountRelation DLO field **RelatedAccountId** maps to the AccountRelationship DMO Object **RelatedAccountId** field.
* The AccountAccountRelation DLO field **RelatedInverseRecordId** maps to the AccountRelationship DMO Object **RelatedInverseRecordId** field.
