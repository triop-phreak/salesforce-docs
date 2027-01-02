---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a1f4c816eae8686b75eadfd76ecce33172d6988acbbea862fb7b1895f8d6bb8f
title: AssessmentEnvelope DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-assessmentenvelope_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-assessmentenvelope_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 672a29004e21fa7d7880dd86afb28f08a3c852c58c8cf7f57208d2b1e63c0664
products:
  - Data 360
---
# AssessmentEnvelope DLO Mappings

The AssessmentEnvelope object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for AssessmentEnvelope](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/AssessmentEnvelope_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the AssessmentEnvelope DMO Object
The AssessmentEnvelope DLO is mapped to the [AssessmentEnvelope DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-assessmentenvelopedmo-dmo.md).


![Mapping diagram for AssessmentEnvelope DLO to AssessmentEnvelope DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/AssessmentEnvelope_to_AssessmentEnvelopeDmo_def_v3.svg '{"class": "image-lg"}')
* The AssessmentEnvelope DLO field **AccountId** maps to the AssessmentEnvelope DMO Object **RecipientId** field.
* The AssessmentEnvelope DLO field **CreatedDate** maps to the AssessmentEnvelope DMO Object **CreatedDate** field.
* The AssessmentEnvelope DLO field **DataSource** maps to the AssessmentEnvelope DMO Object **DataSourceId** field.
* The AssessmentEnvelope DLO field **DataSourceObject** maps to the AssessmentEnvelope DMO Object **DataSourceObjectId** field.
* The AssessmentEnvelope DLO field **ExpirationDateTime** maps to the AssessmentEnvelope DMO Object **ExpirationDateTime** field.
* The AssessmentEnvelope DLO field **Id** maps to the AssessmentEnvelope DMO Object **Id** field.
* The AssessmentEnvelope DLO field **LearnerCaseId** maps to the AssessmentEnvelope DMO Object **RequestReferenceId** field.
* The AssessmentEnvelope DLO field **Name** maps to the AssessmentEnvelope DMO Object **NameInterfaceField** field.
* The AssessmentEnvelope DLO field **NotificationStatus** maps to the AssessmentEnvelope DMO Object **EnvelopeNotificationStatus** field.
* The AssessmentEnvelope DLO field **Status** maps to the AssessmentEnvelope DMO Object **EnvelopeStatus** field.
