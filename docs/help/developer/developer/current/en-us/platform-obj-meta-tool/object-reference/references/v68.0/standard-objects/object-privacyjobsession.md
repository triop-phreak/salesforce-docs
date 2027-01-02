---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ab7d3c96d77cbe2d0dd6313cc2f66b8b9364f7792bbc7470b0340bf6c7b3efff
title: PrivacyJobSession
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-privacyjobsession.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-privacyjobsession.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0b90befab947d9a807aedf544c21602a2e451ae15ddd13459ed8c46b200d1acd
products:
  - Salesforce Platform
---
# PrivacyJobSession

Represents the status of past, ongoing, and scheduled policy jobs in Privacy Center. 

This object is Read-only.

## Version

Introduced in API version 59.0.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- This object is available for users with the Privacy Center license and the Manage Privacy Center Policies user permission.

## Fields

### CreationDate

- **Type:** dateTime
- **Properties:** Filter, Nillable, Sort
- **Description:** The date and time the policy job was created.

### CurrentObject

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The name of the object that the policy job is currently processing.

### EndTime

- **Type:** dateTime
- **Properties:** Filter, Nillable, Sort
- **Description:** The date and time the policy job finished executing.

### FailureLog

- **Type:** textarea
- **Properties:** Nillable
- **Description:** The description of why the policy job failed to execute.

### JobStartType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** How the policy job session was started.
- **Possible values:**
  - **manual**
  - **scheduled**

### JobStatus

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Represents the status of the policy job session.
- **Possible values:**
  - **cancelled**
  - **completed**
  - **failures**
  - **inactive**
  - **running**
  - **running_next**
  - **scheduled**
  - **suspended**

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** Represents the job session record. This is a serialized, automatically generated number field.

### OptionsProcessingFailed

- **Type:** boolean
- **Properties:** Filter
- **Description:** Indicates that the policy job session failed to process the records with the deletion or masking rules in the policy.

### OptionsTraversalComplete

- **Type:** boolean
- **Properties:** Filter
- **Description:** Indicates that the policy job session was completed without errors.

### OptionsTraversalFailed

- **Type:** boolean
- **Properties:** Filter
- **Description:** Indicates that the policy job session was completed with errors.

### OwnerId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the owner of the account associated with this customer.

This field is a polymorphic relationship field.
- **Relationship name:** Owner
- **Relationship type:** relationship
- **Refers to:** [Group](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-group.html), [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### PolicyDescription

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The description of the policy the job session is associated with.

### PolicyName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The name of the policy the job session is associated with.

### PolicyType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The type of policy the job session is associated with.
- **Possible values:**
  - **datamanagement** — Data Management.
  - **datamask** — This policy type is reserved for future use.
  - **rtbf** — Right to Be Forgotten.

### PrivacyPolicyDefinitionId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the policy the job session is executing for.

This field is a relationship field.
- **Relationship name:** PrivacyPolicyDefinition
- **Relationship type:** relationship
- **Refers to:** PrivacyPolicyDefinition

### PrivacyRtbfRequestId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the Right to Be Forgotten request the policy job is executing for.

This field is a relationship field.
- **Relationship name:** PrivacyRtbfRequest
- **Relationship type:** relationship
- **Refers to:** [PrivacyRTBFRequest](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-privacyrtbfrequest.html)

### ScheduledTime

- **Type:** dateTime
- **Properties:** Filter, Nillable, Sort
- **Description:** The date and time the policy job session is scheduled to run.

### SerializedPolicy

- **Type:** textarea
- **Properties:** Nillable
- **Description:** The serial ID of a snapshot of the policy the job session is for. A snapshot of the policy is taken to maintain consistent metadata for the policy the job is for, in case changes are made to the policy while the job is executing.

### StartTime

- **Type:** dateTime
- **Properties:** Filter, Nillable, Sort
- **Description:** The date and time the policy job session started executing.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [PrivacyJobSessionOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [PrivacyJobSessionShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

