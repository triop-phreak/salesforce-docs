---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fe805c2f330ed6ca0a8b1cff784239451f659e69e2b1bda02a8dda995ccbea63
title: SurveyPage DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-surveypage_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-surveypage_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5482b1a4b9348697dd85952ab665f81aaf19df5382c7fc1964c99aa6c4e25472
products:
  - Data 360
---
# SurveyPage DLO Mappings

The SurveyPage object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for SurveyPage](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/SurveyPage_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the SurveyQuestionSection DMO Object
The SurveyPage DLO is mapped to the [SurveyQuestionSection DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-surveyquestionsectiondmo-dmo.md).


![Mapping diagram for SurveyPage DLO to SurveyQuestionSection DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/SurveyPage_to_SurveyQuestionSectionDmo_def_v3.svg '{"class": "image-lg"}')
* The SurveyPage DLO field **DisplayOrder** maps to the SurveyQuestionSection DMO Object **DisplayOrderNumber** field.
* The SurveyPage DLO field **Name** maps to the SurveyQuestionSection DMO Object **Description** field.
* The SurveyPage DLO field **DeveloperName** maps to the SurveyQuestionSection DMO Object **NameInterfaceField** field.
* The SurveyPage DLO field **Id** maps to the SurveyQuestionSection DMO Object **Id** field.
* The SurveyPage DLO field **SurveyVersionId** maps to the SurveyQuestionSection DMO Object **SurveyVersionId** field.
* The SurveyPage DLO field **DataSourceObject** maps to the SurveyQuestionSection DMO Object **DataSourceObjectId** field.
* The SurveyPage DLO field **LastModifiedDate** maps to the SurveyQuestionSection DMO Object **LastModifiedDate** field.
* The SurveyPage DLO field **CreatedDate** maps to the SurveyQuestionSection DMO Object **CreatedDate** field.
* The SurveyPage DLO field **DataSource** maps to the SurveyQuestionSection DMO Object **DataSourceId** field.
