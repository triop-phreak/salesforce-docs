---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d0c36792d8a235d9aa288e4c44572c809738c101e0be7de98483268f6a1615e2
title: WorkFeedback
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/retired-objects/object-workfeedback.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/retired-objects/object-workfeedback.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c9fec3199dd7534fe5f3d08e90881e4422b85ef892c783fe8b24aaf3015743ae
products:
  - Salesforce Platform
---

# WorkFeedback

Represents the answer to a question that a person was asked via a feedback request. Also used to store offered feedback without linking it to a particular question.

**important:** The original WDC (legacy Work.com) feature is retired. This object remains in the API but is unavailable to most orgs. For more information, see [Phased WDC (legacy Work.com) Feature Retirement](https://help.salesforce.com/s/articleView?id=000356306&type=1).

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Additional Considerations and Related Objects

- Ownership is transferred to the requester on submit for certain types (ad-hoc feedback).
- The record is read-only after the request that it’s linked to is set to `Submitted`.
- You can’t link a feedback object to a request unless you are the recipient.
- The question that the feedback is linked to must be part of the same question set that the request is linked to.

## Fields

### Feedback

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: Contains either the free-form text of the answer, or the choice selected by the user. Max length is 65536.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of the WorkFeedback record.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: ID of the owner of the WorkFeedback record.

### QuestionId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort
- **Description**: The question this answer applies to. When this feedback is linked to a request of an unsolicited type, the question ID is null.

### RequestId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The ID of the request this response belongs to, in case of offered feedback.

## Associated Objects

This object has these associated objects. Unless noted, they are available in the same API version as this object.

- [WorkFeedbackOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)
- [WorkFeedbackShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)
