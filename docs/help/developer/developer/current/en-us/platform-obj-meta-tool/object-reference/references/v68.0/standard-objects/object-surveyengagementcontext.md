---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 39e51da9ec47de735a14e9e10b50b9f03acc32c43953f65b8607de92fa10b428
title: SurveyEngagementContext
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-surveyengagementcontext.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-surveyengagementcontext.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 38751635914bdb2eb44e68434cc18ef769b7a99b3167892b50a7ff7631daabc4
products:
  - Salesforce Platform
---
# SurveyEngagementContext

Represents the context based on which a survey invitation was sent or a survey response was received.

## Version

Introduced in API version 49.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

**note:** You can’t define custom fields for the SurveyEngagementContext object using the Object Manager.

## Fields

### ContextType

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Context type based on which the survey invitation was sent or the response was received.

### ContextValue

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Context based on which the survey invitation was sent or the response was received.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Name of the record.

### SurveyInvitationId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** ID of the survey invitation.
- **Relationship name:** SurveyInvitation
- **Relationship type:** relationship
- **Refers to:** [SurveyInvitation](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-surveyinvitation.html)

### SurveyResponseId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** ID of the survey response.
- **Relationship name:** SurveyResponse
- **Relationship type:** relationship
- **Refers to:** [SurveyResponse](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-surveyresponse.html)

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [SurveyEngagementContextShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

