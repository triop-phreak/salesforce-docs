---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1b4b282f4c47372a8cb3da63d333c90b4a7a401806c3984a4d959da746e4b16b
title: Batch Personalization Output DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/einstein-personalization/einstein-personalization/guides/data-model-objects/batch-personalization-output-dmo.md
canonical_url: https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/batch-personalization-output-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 990165888043e6e28d92ddd008417617cd683b3598d427d59c8aef80975ac747
products:
  - Salesforce Personalization
---
# Batch Personalization Output DMO

The Batch Personalization Output Data Model Object (DMO) captures information about the decisions created for a batch personalization.

## Object API Name

The API name is automatically generated from the batch personalization name.

## Primary Key

Personalization Batch Decision Output Id (`Id__c`).

## All Fields

| Field Name                                             | Field API Name                      | Description                                                                                                                                                                                                                                                                                 | Data Type |
| :----------------------------------------------------- | :---------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | :-------- |
| Profile Id                                             | `ProfileID__c`                      | The unified individual ID of the record that's personalized (if available) or the individual ID.                                                                                                                                                                                            | Text      |
| Individual Id                                          | `IndividualId__c`                   | The individual identifier used during personalization.                                                                                                                                                                                                                                      | Text      |
| Key Qualifier Personalization Batch Decision Output Id | `KQ_Id__c`                          | The internal ID used by Data Cloud for table indexing.                                                                                                                                                                                                                                      | Text      |
| Segment Id                                             | `SegmentId__c`                      | The ID of the segment the batch Personalization is run on.                                                                                                                                                                                                                                  | Text      |
| Personalization Point Id                               | `PersonalizationPointId__c`         | The ID of the personalization point that is used to generate the activation data.                                                                                                                                                                                                           | Text      |
| Personalization Point Api Name                         | `PersonalizationPointApiName__c`    | The API name or developer name of the personalization point that is used to generate the activation data.                                                                                                                                                                                   | Text      |
| Personalization Decision Id                            | `PersonalizationDecisionId__c`      | The ID of the personalization decision selected in the personalization point that is used to generate the activation data.                                                                                                                                                                  | Text      |
| Personalization Batch Decision Id                      | `PersonalizationBatchDecisionId__c` | The ID of the batch personalization that created the output.                                                                                                                                                                                                                                | Text      |
| Personalization Id                                     | `PersonalizationId__c`              | The unique identifier for the personalization request that is generated by Personalization.                                                                                                                                                                                                 | Text      |
| Last Updated Date Time                                 | `LastUpdatedDateTime__c`            | The date and time when the personalization is performed.                                                                                                                                                                                                                                    | DateTime  |
| Activation Data                                        | `ActivationData__c`                 | The JSON payload containing the personalization response returned by the personalization platform for the given individual, unified individual, personalization point, and personalization decision. The JSON payload structure is similar to a standard personalization decision response. | Text      |
| Unified Individual Id                                  | `UnifiedIndividualId__c`            | The unified individual ID of the record that’s personalized.                                                                                                                                                                                                                                | Text      |
