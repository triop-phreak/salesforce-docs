---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8dfcfb5d8e4731e59ceb8192ef641c806afe48edecea8d49e7df9eae2203eac6
title: PrivacySessionRecordFailure
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-privacysessionrecordfailure.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-privacysessionrecordfailure.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 118fd40f815382850b0791983ae31949096038de3851acbc210a1a20c3af2182
products:
  - Salesforce Platform
---
# PrivacySessionRecordFailure

Represents error messages encountered during policy job executions in Privacy Center.

## Version

Introduced in API version 58.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- This object is available for users with the Privacy Center license and the Manage Privacy Center Policies user permission.

## Fields

### ErrorMessage

- **Type:** textarea
- **Properties:** Nillable
- **Description:** The description of the error encountered during the policy job execution.

### ErrorType

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The type of error encountered during the policy job execution.

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** Represents the job session record. This is a serialized, automatically generated number field.

### PrivacyObjectSessionId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the object in the policy job session.

This field is a relationship field.
- **Relationship name:** PrivacyObjectSession
- **Relationship type:** relationship
- **Refers to:** [PrivacyObjectSession](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-privacyobjectsession.html)

### RecordIdNumber

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the record that failed to be processed by the policy job.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [PrivacySessionRecordFailureOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [PrivacySessionRecordFailureShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

