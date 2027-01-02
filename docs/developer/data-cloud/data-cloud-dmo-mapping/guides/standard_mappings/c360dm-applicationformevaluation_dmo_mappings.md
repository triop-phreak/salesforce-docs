---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1836ad337e12f2814fc50698065bbb297c4deca8cd8e9437bfac491e38a62d79
title: ApplicationFormEvaluation DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-applicationformevaluation_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-applicationformevaluation_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b041e51200fa940814dfe048ad478a24d9b085cec3060a3e22248a87cf79d34c
products:
  - Data 360
---
# ApplicationFormEvaluation DLO Mappings

The ApplicationFormEvaluation object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for ApplicationFormEvaluation](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/ApplicationFormEvaluation_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the ApplicationReview DMO Object
The ApplicationFormEvaluation DLO is mapped to the [ApplicationReview DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-applicationreviewdmo-dmo.md).


![Mapping diagram for ApplicationFormEvaluation DLO to ApplicationReview DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/ApplicationFormEvaluation_to_ApplicationReviewDmo_def_v3.svg '{"class": "image-lg"}')
* The ApplicationFormEvaluation DLO field **ApplicationFormRelationId** maps to the ApplicationReview DMO Object **ApplicationItemId** field.
* The ApplicationFormEvaluation DLO field **Comments** maps to the ApplicationReview DMO Object **Comment** field.
* The ApplicationFormEvaluation DLO field **DataSource** maps to the ApplicationReview DMO Object **DataSourceId** field.
* The ApplicationFormEvaluation DLO field **DataSourceObject** maps to the ApplicationReview DMO Object **DataSourceObjectId** field.
* The ApplicationFormEvaluation DLO field **Decision** maps to the ApplicationReview DMO Object **ApplicationReviewRecommendation** field.
* The ApplicationFormEvaluation DLO field **EvaluatorId** maps to the ApplicationReview DMO Object **AssignedUserId** field.
* The ApplicationFormEvaluation DLO field **Id** maps to the ApplicationReview DMO Object **Id** field.
* The ApplicationFormEvaluation DLO field **Mapped_Date** maps to the ApplicationReview DMO Object **EndDate** field.
* The ApplicationFormEvaluation DLO field **Name** maps to the ApplicationReview DMO Object **NameInterfaceField** field.
