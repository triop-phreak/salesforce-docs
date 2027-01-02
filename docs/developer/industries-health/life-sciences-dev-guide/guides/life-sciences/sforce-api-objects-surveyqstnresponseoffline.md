---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e90e12c6ffd732438713d27559acfcdbde08c56ffbeb4982dd931b9cb2f4cd71
title: SurveyQstnResponseOffline
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-surveyqstnresponseoffline.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-surveyqstnresponseoffline.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a6899cfeccd3442f240565a067a9638b35bd2afc39265243a3f0cc152adf3911
products:
  - Life Sciences
---

# SurveyQstnResponseOffline

Represents a participant’s answer to a specific survey question, for both offline and staging environments. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### Datatype

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Specifies the data type of the question response.
- **Possible values**:

  - `Boolean`
  - `Date`
  - `Double`
  - `Int`
  - `Number`
  - `String`

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record or list view.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The identifier of the offline or staging question response record.

### ResponseValue

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The response provided by a participant for a question.

### SourceSystemIdentifier

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The identifier of the record in the source system.

### SourceSystemName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The name of the system from which data is loaded into this object.

### SurveyQuestionId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The ID of the survey question responded by the participant.

  This field is a relationship field.

- **Relationship Name**: SurveyQuestion
- **Refers To**: SurveyQuestion

### SurveyResponseOfflineId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The ID of the survey response offline record that’s associated with the survey question response offline record.

  This field is a relationship field.

- **Relationship Name**: SurveyResponseOffline
- **Relationship Type**: Master-detail
- **Refers To**: SurveyResponseOffline

