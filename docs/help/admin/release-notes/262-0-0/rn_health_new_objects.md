---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4e6fbab2e2db8e8a12813f26fb8b5688305c9c701cdd7513bdc6f5bc107e201f
title: New and Changed Objects in Agentforce Health
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_health_new_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_health_new_objects.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d6b9894589993c102d9b7b44c8d3014cb3e751a60a638238d74bace8bafea263
description: Store and access more data with these new and changed Agentforce Health (formerly Health Cloud) objects.
products:
  - Cross Cloud
release: "262"
---
# New and Changed Objects in Agentforce Health

Store and access more data with these new and changed Agentforce Health (formerly Health Cloud) objects.

## Document AI for Health

Represent the storage location and repository type, such as, S3 or Salesforce Files, used for batch processing. It defines the folder path where documents are collected before being sent for automated data extraction

Use the new DocumentExtrctDefProcFldr object.

Define the specific execution point and logic for document processing. It maps a sequence step to a targeted Flow, ensuring extracted data is correctly processed

Use the new DocumentExtractionDefStep object.

Represent the association between a document extraction request and the records created as part of the document extraction process. For example, it can be used to show extracted data in context with the source document

Use the new DocumentExtractionRqstRec object.

Represent the page range to extract data from the PDF, such as 5-8

Use the new PageSelection field on the DocumentExtractionRequest object.

Specify the processing type that determines the default logic for downstream action plans

Use the new ProcessType field on the ActionPlan object.

Represent the number used to track updates and revisions to the action plan template or plan

Use the new Version field on the ActionPlan object.

Specify the processing type that determines the default logic for downstream action plans

Use the new ProcessType field on the ActionPlanTemplate object.

Represent the number used to track updates and revisions to the action plan template or plan

Use the new Version field on the ActionPlanTemplate object.

## Home Health

Represent the source details of an order associated with the home healthcare visit

Use the new OrderSource object.

## Assessments

Specify the usage type based on the action for the external assessment. For example, whether to launch the assessment or create a care plan

Use the new UsageType field on the ExternalAssessmentDefinition object.

Represent the guideline reference that the external assessment is based on

Use the new AssessmentReferenceType field on the ExternalAssessmentDefinition object.

Specify the status of the external assessment

Use the new Status field on the ExternalAssessmentDefinition object.

Represent the description of the external assessment

Use the new Description field on the ExternalAssessmentDefinition object.

Indicate whether it's mandatory to administer the suggested assessment

Use the new IsRequired field on the SuggestedAssessmentDef object.

Represent the source that the suggested assessment is generated from

Use the new SuggestionSourceName field on the SuggestedAssessmentReason object.

Represent the reason that the assessment is suggested

Use the new SuggestionReason field on the SuggestedAssessmentReason object.

## Clinical Data Model

Represent the medication request, clinical service request, medication statement, or care plan that the diagnostic summary is primarily based on

Use the updated BasedOnId field on the DiagnosticSummary object.

Represent the person or organization that is primarily responsible for interpreting the diagnostic summary and its conclusions

Use the updated InterpretedById field on the DiagnosticSummary object.

Represent the care performer that is primarily responsible for issuing the diagnostic summary

Use the updated IssuedById field on the DiagnosticSummary object.

Specify the type of detail relationship between the diagnostic summary record and the detail record

Use the updated DetailType field on the DiagnosticSummaryDetail object.

Represent the record that provides additional detail to the diagnostic summary record

Use the updated DetailRecordId field on the DiagnosticSummaryDetail object.

#### See Also

- [_Salesforce Developer Guide_: Discovery Framework Standard Objects](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/discovery_framework_standard_objects.htm)
- [_Salesforce Developer Guide_: Clinical Data Model](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/hc_clinical_data_model.htm)
- [_Salesforce Developer Guide_: Disease Surveillance](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/hc_disease_surveillance_data_model.htm)