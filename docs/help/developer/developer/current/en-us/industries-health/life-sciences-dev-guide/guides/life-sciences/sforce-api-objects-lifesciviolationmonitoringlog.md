---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 637c91a1ffa3c83828355c20f8c80c8e0c32f4fe3a4f108b582a9dda7c6cc25d
title: LifeSciViolationMonitoringLog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-lifesciviolationmonitoringlog.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-lifesciviolationmonitoringlog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 23095c392b35722da69d3e2c7ce9718928ef2b1561a5139e386d1f06bd69d6b3
products:
  - Life Sciences
---

# LifeSciViolationMonitoringLog

Records an audit event when text matches a configured screening phrase. This object is available in API version 69.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### EvaluationContextIdentifier

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The business record ID providing evaluation context when the primary record is unavailable.

### EvaluationIdentifier

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The unique identifier linking multiple violations generated within a single evaluation.

### EvaluationMode

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The evaluation mode that was used when the violation was found.
- **Possible values**:

  - `KeywordOffline`
  - `PatternOffline`
  - `PromptTemplate`

### Feature

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The application context where the flagged text came from.
- **Possible values**:

  - `Visit Agent`
  - `Visit Engagement`
  - `Email`

### FieldApiName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The API name of the evaluated field.

### FlaggedText

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The part of the text that violated a policy.

### Name

- **Type**: string
- **Properties**: Defaulted on create, Filter, idLookup, Sort
- **Description**: The system-generated ID for this compliance entry.

### ObjectApiName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The API name of the object that contains the evaluated field.

### Outcome

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The action taken when a compliance violation was detected.
- **Possible values**:

  - `Block`
  - `Warn`
  - `Log`

### PolicyId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The compliance policy that was active when the violation was found.

  This field is a relationship field.

- **Relationship Name**: Policy
- **Refers To**: 

### PolicyType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The policy type when it was created: AI, Offline, or AI with offline fallback.
- **Possible values**:

  - `AI`
  - `Offline`
  - `AI+Offline`

### RelatedRecordIdentifier

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The ID of the record that contains the evaluated text.

### ReviewedById

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The compliance reviewer who recorded the review decision.

  This field is a relationship field.

- **Relationship Name**: ReviewedBy
- **Refers To**: User

### ReviewedDateTime

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The date and time when the compliance reviewer recorded the decision.

### ReviewNotes

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: Notes that the compliance reviewer added during the review.

### ReviewStatus

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The decision that the compliance reviewer recorded for this violation.
- **Possible values**:

  - `Pending`
  - `Confirmed`
  - `FalsePositive`

### Severity

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The level of risk associated with the flagged phrase.
- **Possible values**:

  - `Critical`
  - `High`
  - `Medium`
  - `Low`

### SubmittedById

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The user who entered the flagged text.

  This field is a relationship field.

- **Relationship Name**: SubmittedBy
- **Refers To**: User

### SubmittedText

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The complete text that was evaluated.

### SuggestedFix

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The AI-generated text that resolves the compliance violation.

### ViolationReason

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The explanation recorded for the violation.

### WarningText

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The warning message shown to the user when their text matched a restricted phrase.
