---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ccd5111c3c51757c5a4f0a1f1c393146b43c1b8369bb468348ac3432abcdcc0b
title: ApplicationForm DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-applicationform_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-applicationform_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 933a35aca71a7bb970559a05e74014d8685d9c00de56f69b1c074d43abc4fb01
products:
  - Data 360
---
# ApplicationForm DLO Mappings

The ApplicationForm object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for ApplicationForm](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/ApplicationForm_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the Application DMO Object
The ApplicationForm DLO is mapped to the [Application DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-applicationdmo-dmo.md).


![Mapping diagram for ApplicationForm DLO to Application DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/ApplicationForm_to_ApplicationDmo_def_v3.svg '{"class": "image-lg"}')
* The ApplicationForm DLO field **AccountId** maps to the Application DMO Object **AccountId** field.
* The ApplicationForm DLO field **DataSource** maps to the Application DMO Object **DataSourceId** field.
* The ApplicationForm DLO field **DataSourceObject** maps to the Application DMO Object **DataSourceObjectId** field.
* The ApplicationForm DLO field **Id** maps to the Application DMO Object **Id** field.
* The ApplicationForm DLO field **Name** maps to the Application DMO Object **NameInterfaceField** field.
* The ApplicationForm DLO field **ApplicationStatus** maps to the Application DMO Object **ApplicationStatus** field.
* The ApplicationForm DLO field **SubmissionDate** maps to the Application DMO Object **SubmissionDateTime** field.
* The ApplicationForm DLO field **UsageType** maps to the Application DMO Object **UsageType** field.
* The ApplicationForm DLO field **BusinessTypeId** maps to the Application DMO Object **BusinessTypeId** field.
* The ApplicationForm DLO field **City** maps to the Application DMO Object **CityName** field.
* The ApplicationForm DLO field **State** maps to the Application DMO Object **StateName** field.
* The ApplicationForm DLO field **Street** maps to the Application DMO Object **StreetName** field.
* The ApplicationForm DLO field **PostalCode** maps to the Application DMO Object **PostalCode** field.
* The ApplicationForm DLO field **Country** maps to the Application DMO Object **CountryName** field.
* The ApplicationForm DLO field **Latitude** maps to the Application DMO Object **Latitude** field.
* The ApplicationForm DLO field **Longitude** maps to the Application DMO Object **Longitude** field.
* The ApplicationForm DLO field **GeocodeAccuracy** maps to the Application DMO Object **GeocodeAccuracy** field.
* The ApplicationForm DLO field **ApplicationCategory** maps to the Application DMO Object **ApplicationCategory** field.
* The ApplicationForm DLO field **ReturnReason** maps to the Application DMO Object **ReturnReasonDesc** field.
* The ApplicationForm DLO field **IsReturned** maps to the Application DMO Object **WasReturned** field.
* The ApplicationForm DLO field **Score** maps to the Application DMO Object **MatchScoreNumber** field.
* The ApplicationForm DLO field **ScoreReason** maps to the Application DMO Object **MatchScoreReasonText** field.
* The ApplicationForm DLO field **Stage** maps to the Application DMO Object **ApplicationStage** field.
