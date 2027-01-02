---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9d8ea9adf7096e046770b21b7f77d3a9a5016c69524c97d6e6edd26334720647
title: Appraisal DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-appraisal_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-appraisal_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d5392f13c478f9b144565ea5081fac1e4fcf0d9893bfdf3e8de031226769872b
products:
  - Data 360
---
# Appraisal DLO Mappings

The Appraisal object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for Appraisal](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Appraisal_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the Appraisal DMO Object
The Appraisal DLO is mapped to the [Appraisal DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-appraisaldmo-dmo.md).


![Mapping diagram for Appraisal DLO to Appraisal DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Appraisal_to_AppraisalDmo_def_v3.svg '{"class": "image-lg"}')
* The Appraisal DLO field **PurposeType** maps to the Appraisal DMO Object **PurposeType** field.
* The Appraisal DLO field **Comment** maps to the Appraisal DMO Object **CommentText** field.
* The Appraisal DLO field **DataSource** maps to the Appraisal DMO Object **DataSourceId** field.
* The Appraisal DLO field **DataSourceObject** maps to the Appraisal DMO Object **DataSourceObjectId** field.
* The Appraisal DLO field **Id** maps to the Appraisal DMO Object **Id** field.
* The Appraisal DLO field **Name** maps to the Appraisal DMO Object **AppraisalName** field.
* The Appraisal DLO field **Status** maps to the Appraisal DMO Object **AppraisalStatus** field.
* The Appraisal DLO field **AppraisedById** maps to the Appraisal DMO Object **AppraisedByRelatedRecordId** field.
* The Appraisal DLO field **ReferenceRecordId** maps to the Appraisal DMO Object **RelatedRecordId** field.
* The Appraisal DLO field **InitiatedById** maps to the Appraisal DMO Object **InitiatedByRelatedRecordId** field.
* The Appraisal DLO field **Is_Active** maps to the Appraisal DMO Object **IsActive** field.
* The Appraisal DLO field **Final_Appraisal_Value** maps to the Appraisal DMO Object **FinalAppraisalValueAmt** field.
* The Appraisal DLO field **Total_Item_Final_Value** maps to the Appraisal DMO Object **TotalItemFinalValueAmt** field.
* The Appraisal DLO field **Total_Adjustment_Value** maps to the Appraisal DMO Object **TotalAdjustmentValueAmt** field.
* The Appraisal DLO field **Fee_Amount** maps to the Appraisal DMO Object **FeeAmt** field.
* The Appraisal DLO field **Validity_End_Date** maps to the Appraisal DMO Object **ValidityEndDate** field.
