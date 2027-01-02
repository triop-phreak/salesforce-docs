---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f0005537d6b08b55aa4128f409c0328118ac20fbb230d11fe50e159ad7adf5f9
title: Survey DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-survey_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-survey_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cb0ac9a05dfdc4cc84dbdc868430e7b802c6775b1109e6802619c58fc8a2b9aa
products:
  - Data 360
---
# Survey DLO Mappings

The Survey object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for Survey](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Survey_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the Survey DMO Object
The Survey DLO is mapped to the [Survey DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-surveydmo-dmo.md).


![Mapping diagram for Survey DLO to Survey DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Survey_to_SurveyDmo_def_v3.svg '{"class": "image-lg"}')
* The Survey DLO field **DataSource** maps to the Survey DMO Object **DataSourceId** field.
* The Survey DLO field **Id** maps to the Survey DMO Object **Id** field.
* The Survey DLO field **Name** maps to the Survey DMO Object **Description** field.
* The Survey DLO field **DeveloperName** maps to the Survey DMO Object **NameInterfaceField** field.
* The Survey DLO field **CreatedDate** maps to the Survey DMO Object **CreatedDate** field.
* The Survey DLO field **ActiveVersionId** maps to the Survey DMO Object **ActiveSurveyVersionId** field.
* The Survey DLO field **NamespacePrefix** maps to the Survey DMO Object **NamePrefix** field.
* The Survey DLO field **LastModifiedDate** maps to the Survey DMO Object **LastModifiedDate** field.
* The Survey DLO field **SurveyType** maps to the Survey DMO Object **SurveyType** field.
* The Survey DLO field **DataSourceObject** maps to the Survey DMO Object **DataSourceObjectId** field.
