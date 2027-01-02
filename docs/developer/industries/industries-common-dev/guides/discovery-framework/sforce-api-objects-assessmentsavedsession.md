---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 56f28dc233dc58eb523d129eb3922e33b99fa7122b9d8c8f0cf5be5209609bed
title: AssessmentSavedSession
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/discovery-framework/sforce-api-objects-assessmentsavedsession.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-assessmentsavedsession.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4262dc20006367d7a18c83e7a2465cf1449e5b5b883802ca86835572638f3c0a
products:
  - Industry Solutions
---

# AssessmentSavedSession

Represents a session of an assessment that's saved to resume for later. This object is available in API version 62.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AssessmentId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The assessment record for which the session is saved.

  This field is a relationship field.

- **Relationship Name**: Assessment
- **Relationship Type**: Master-detail
- **Refers To**: Assessment

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The most recent date on which a user referenced the record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The most recent date on which a user viewed the record.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of the assessment saved session record.

### UsageType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Specifies the use case of the saved assessment session.
- **Possible values**:

  - `HealthCloud`

