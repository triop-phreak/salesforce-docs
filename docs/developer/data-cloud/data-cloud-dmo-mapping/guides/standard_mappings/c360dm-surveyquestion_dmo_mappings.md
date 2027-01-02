---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1247b749d29412d92519c1505cac590295c07ff9072fd257843e695145712ba6
title: SurveyQuestion DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-surveyquestion_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-surveyquestion_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 132263f2ab25c1da18379826f0a37ee0739ad9b001c345caa0e85f0a2a4896cb
products:
  - Data 360
---
# SurveyQuestion DLO Mappings

The SurveyQuestion object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for SurveyQuestion](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/SurveyQuestion_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the SurveyQuestion DMO Object
The SurveyQuestion DLO is mapped to the [SurveyQuestion DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-surveyquestiondmo-dmo.md).


![Mapping diagram for SurveyQuestion DLO to SurveyQuestion DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/SurveyQuestion_to_SurveyQuestionDmo_def_v3.svg '{"class": "image-lg"}')
* The SurveyQuestion DLO field **DataSource** maps to the SurveyQuestion DMO Object **DataSourceId** field.
* The SurveyQuestion DLO field **QuestionType** maps to the SurveyQuestion DMO Object **SurveyQuestionType** field.
* The SurveyQuestion DLO field **QuestionName** maps to the SurveyQuestion DMO Object **Description** field.
* The SurveyQuestion DLO field **Name** maps to the SurveyQuestion DMO Object **NameInterfaceField** field.
* The SurveyQuestion DLO field **Id** maps to the SurveyQuestion DMO Object **Id** field.
* The SurveyQuestion DLO field **DataSourceObject** maps to the SurveyQuestion DMO Object **DataSourceObjectId** field.
* The SurveyQuestion DLO field **LastModifiedDate** maps to the SurveyQuestion DMO Object **LastModifiedDate** field.
* The SurveyQuestion DLO field **CreatedDate** maps to the SurveyQuestion DMO Object **CreatedDate** field.
* The SurveyQuestion DLO field **IsDeprecated** maps to the SurveyQuestion DMO Object **IsDeprecated** field.
* The SurveyQuestion DLO field **QuestionOrder** maps to the SurveyQuestion DMO Object **DisplayOrderNumber** field.
* The SurveyQuestion DLO field **SurveyPageId** maps to the SurveyQuestion DMO Object **SurveyQuestionSectionId** field.
