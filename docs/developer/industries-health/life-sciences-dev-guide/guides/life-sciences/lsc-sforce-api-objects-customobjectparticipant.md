---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 83434d26ff23c80ad0f94c13078da994096df9ed053366e41daaffd73d8f1ddd
title: CustomObjectParticipant
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/lsc-sforce-api-objects-customobjectparticipant.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/lsc-sforce-api-objects-customobjectparticipant.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e5ade9afa61704c74330af50f8e2e0b1c1e874718a39b655e902a6947fc6325d
products:
  - Life Sciences
---

# CustomObjectParticipant

Standard and custom fields extend the standard CustomObjectParticipant object to represent information about the individual collaborating on or who needs to be informed of the Medical Insight.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `update()`, `upsert()`

## Fields

### Comments

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The additional information about the participant.

### IsActive

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the participant is an active user in the system (true) or not (false).
-   **Default value**: `false`

### ParticipantId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The user or group associated with this participant. This field is a polymorphic relationship field.
-   **Relationship Name**: Participant
-   **Refers To**: Group, User

### ParticipantRoleId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The role associated with the participant. This field is a relationship field.
-   **Relationship Name**: ParticipantRole
-   **Refers To**: ParticipantRole

### ReferenceObjectId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort
-   **Description**: The parent custom object record that's related to this participant record. This field is a polymorphic relationship field.
-   **Relationship Name**: ReferenceObject
-   **Refers To**: AccountExtension__c, BenefitManagementRecertification__c, CustomTest__c, Custom_Test_detail__c, MetadataTestObject__c, RelatedListValidation__c, TestCustomField__c, lsc4ce__Foo__c, omnistudio__CardFrameworkConfiguration__c, omnistudio__DRBatchQueue__c, omnistudio__DRBulkData__c, omnistudio__DREncryption__c, omnistudio__DRWorker__c, omnistudio__Interface_DRGeneric__c, omnistudio__TestResult__c, omnistudio__TriggerSetup__c, omnistudio__UISettings__c, omnistudio__VlocityDataPack__c, omnistudio__VlocityDocuSignTemplate__c, omnistudio__VlocityErrorLogEntry__c, omnistudio__VlocityScheduledJob__c, omnistudio__VlocityTrackingEntry__c

