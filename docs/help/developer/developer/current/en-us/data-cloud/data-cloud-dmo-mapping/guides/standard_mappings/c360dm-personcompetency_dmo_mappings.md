---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b3d3acab4386ca2485b269f0a1ddc4e8927d84569972700a60fde4980d60ee2d
title: PersonCompetency DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-personcompetency_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-personcompetency_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8f2449396a62c8ca3a77a40562504785739cfb1827eece952bd8685e71d5dc56
products:
  - Data 360
---
# PersonCompetency DLO Mappings

The PersonCompetency object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for PersonCompetency](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/PersonCompetency_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the PersonCompetency DMO Object
The PersonCompetency DLO is mapped to the [PersonCompetency DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-personcompetencydmo-dmo.md).


![Mapping diagram for PersonCompetency DLO to PersonCompetency DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/PersonCompetency_to_PersonCompetencyDmo_def_v3.svg '{"class": "image-lg"}')
* The PersonCompetency DLO field **CompetencyId** maps to the PersonCompetency DMO Object **CompetencyId** field.
* The PersonCompetency DLO field **DataSourceObject** maps to the PersonCompetency DMO Object **DataSourceObjectId** field.
* The PersonCompetency DLO field **DataSource** maps to the PersonCompetency DMO Object **DataSourceId** field.
* The PersonCompetency DLO field **EffectiveEndDateOnly** maps to the PersonCompetency DMO Object **EffectiveEndDate** field.
* The PersonCompetency DLO field **EffectiveStartDateOnly** maps to the PersonCompetency DMO Object **EffectiveStartDate** field.
* The PersonCompetency DLO field **Id** maps to the PersonCompetency DMO Object **Id** field.
* The PersonCompetency DLO field **PersonId** maps to the PersonCompetency DMO Object **AccountContactId** field.
* The PersonCompetency DLO field **PersonId** maps to the PersonCompetency DMO Object **AccountId** field.
* The PersonCompetency DLO field **ProficiencyLevel** maps to the PersonCompetency DMO Object **PersonProficiencyLevel** field.
* The PersonCompetency DLO field **QualificationLevel** maps to the PersonCompetency DMO Object **QualificationLevelNumber** field.
* The PersonCompetency DLO field **Stage** maps to the PersonCompetency DMO Object **PersonCompetencyStage** field.
* The PersonCompetency DLO field **VerificationDateOnly** maps to the PersonCompetency DMO Object **VerificationDate** field.
* The PersonCompetency DLO field **VerificationStatus** maps to the PersonCompetency DMO Object **VerificationStatus** field.
* The PersonCompetency DLO field **VerificationSummary** maps to the PersonCompetency DMO Object **VerificationSummaryText** field.

## Mappings to the PersonSkill DMO Object
The PersonCompetency DLO is mapped to the [PersonSkill DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-personskilldmo-dmo.md).


![Mapping diagram for PersonCompetency DLO to PersonSkill DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/PersonCompetency_to_PersonSkillDmo_def_v3.svg '{"class": "image-lg"}')
* The PersonCompetency DLO field **CompetencyId** maps to the PersonSkill DMO Object **SkillId** field.
* The PersonCompetency DLO field **DataSourceObject** maps to the PersonSkill DMO Object **DataSourceObjectId** field.
* The PersonCompetency DLO field **DataSource** maps to the PersonSkill DMO Object **DataSourceId** field.
* The PersonCompetency DLO field **Id** maps to the PersonSkill DMO Object **Id** field.
* The PersonCompetency DLO field **Name** maps to the PersonSkill DMO Object **NameInterfaceField** field.
* The PersonCompetency DLO field **PersonId** maps to the PersonSkill DMO Object **PersonId** field.
* The PersonCompetency DLO field **ProficiencyLevel** maps to the PersonSkill DMO Object **PersonSkillProficiencyLevel** field.
* The PersonCompetency DLO field **VerificationStatus** maps to the PersonSkill DMO Object **PersonSkillVerificationStatus** field.
* The PersonCompetency DLO field **VerificationSummary** maps to the PersonSkill DMO Object **VerificationSummary** field.
