---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 865ba72efe168ee6765678e94025225cdc97782e81453405ecb0d1e74416af6a
title: WorkFeedbackQuestionSet
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/retired-objects/object-workfeedbackquestionset.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/retired-objects/object-workfeedbackquestionset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c5f1d8ed1997f65838199060c8b1eb848a830e113c766b2598564dc0912577f2
products:
  - Salesforce Platform
---

# WorkFeedbackQuestionSet

Represents a set of questions being asked. The question set is used to link all the individual requests where different recipients were asked the same set of questions on the same subject.

**important:** The original WDC (legacy Work.com) feature is retired. This object remains in the API but is unavailable to most orgs. For more information, see [Phased WDC (legacy Work.com) Feature Retirement](https://help.salesforce.com/s/articleView?id=000356306&type=1).

In the WDC performance application, a question set defines the type of summaries and their due dates that will accompany the deployment of a specific performance summary cycle.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### DueDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The date that this specific question set is expected to be submitted by the recipient. This field applies only to performance summaries.

### FeedbackType

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description**: The description of the collection of questions that are written in context to the type of recipient answering them, relative to the subject of the summary. This field applies only to performance summaries.

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The name of the question set. Maximum length is 225 characters.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: ID of the owner of the WorkFeedbackQuestionSet.

### PerformanceCycleId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort
- **Description**: If a question set is associated to a performance summary cycle, then that cycle ID is referenced in this field. This field applies only to performance summaries.

## Associated Objects

This object has these associated objects. Unless noted, they are available in the same API version as this object.

- [WorkFeedbackQuestionSetOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)
- [WorkFeedbackQuestionSetShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)
