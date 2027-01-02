---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9386ada8e460a3e1c464a964cbc56d981ff82731701845e8eff2ce7548c99bb3
title: SkillRequirement DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-skillrequirement_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-skillrequirement_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b69305443d6490f9e9b49932179bcb68e644e9617271eb1653186e1c434f9f37
products:
  - Data 360
---
# SkillRequirement DLO Mappings

The SkillRequirement object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for SkillRequirement](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/SkillRequirement_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the RequiredSkill DMO Object
The SkillRequirement DLO is mapped to the [RequiredSkill DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-requiredskilldmo-dmo.md).


![Mapping diagram for SkillRequirement DLO to RequiredSkill DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/SkillRequirement_to_RequiredSkillDmo_def_v3.svg '{"class": "image-lg"}')
* The SkillRequirement DLO field **CreatedById** maps to the RequiredSkill DMO Object **CreatedById** field.
* The SkillRequirement DLO field **CreatedDate** maps to the RequiredSkill DMO Object **CreatedDate** field.
* The SkillRequirement DLO field **DataSource** maps to the RequiredSkill DMO Object **DataSourceId** field.
* The SkillRequirement DLO field **DataSourceObject** maps to the RequiredSkill DMO Object **DataSourceObjectId** field.
* The SkillRequirement DLO field **Id** maps to the RequiredSkill DMO Object **Id** field.
* The SkillRequirement DLO field **LastModifiedById** maps to the RequiredSkill DMO Object **LastModifiedById** field.
* The SkillRequirement DLO field **LastModifiedDate** maps to the RequiredSkill DMO Object **LastModifiedDate** field.
* The SkillRequirement DLO field **RelatedRecordId** maps to the RequiredSkill DMO Object **RelatedRecordId** field.
* The SkillRequirement DLO field **SkillId** maps to the RequiredSkill DMO Object **SkillId** field.
* The SkillRequirement DLO field **SkillLevel** maps to the RequiredSkill DMO Object **SkillLevelNumber** field.
* The SkillRequirement DLO field **SkillNumber** maps to the RequiredSkill DMO Object **NameInterfaceField** field.
* The SkillRequirement DLO field **SkillPriority** maps to the RequiredSkill DMO Object **SkillPriorityNumber** field.
