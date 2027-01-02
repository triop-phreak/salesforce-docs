---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1b6e80ca11df4619a9e44b72daa91a0b32b8dd597129d2d60bb427b1f0f293f9
title: KnowledgeArticleFeedback
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-knowledgearticlefeedback.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-knowledgearticlefeedback.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cc5f019fcf0fae4555916dd6daa20535cce35be7b20d7160a4e075c890e51898
products:
  - Salesforce Platform
---
# KnowledgeArticleFeedback

Represents information about feedback from users on Knowledge articles and details about assignment of feedback to the article owner or team to take action.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Version

Introduced in API version 64.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`, `delete()`, `update()`

**note:** A KnowledgeArticleFeedback record is created only when a user submits ‌feedback.

## Special Access Rules
- Knowledge must be enabled in your org. A user must have the View Articles permission enabled. Salesforce Knowledge users, unlike customer and partner users, must also be granted the `Knowledge User` feature license. Knowledge Article Feedback Org Preference should also be enabled.

## Fields

### AssignedToId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Description:** The queue name or user ID of the feedback assignee, who reviews and takes action on the feedback.

This field is a polymorphic relationship field.
- **Relationship name:** AssignedTo
- **Relationship type:** relationship
- **Refers to:** Queue, [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### FeedbackResponseId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The unique ID of the feedback response associated with the feedback record.

This field is a relationship field.
- **Relationship name:** FeedbackResponse
- **Relationship type:** relationship
- **Refers to:** [SurveyResponse](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-surveyresponse.html)

### FeedbackSource

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** The source of feedback.
- **Possible values:**
  - **Internal**
  - **Community**

### FeedbackSubmitterId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the user who submitted feedback.

This field is a relationship field.
- **Relationship name:** FeedbackSubmitter
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### IsLiked

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** The answer to the Article Liked question in the feedback form.

The default value is false

### KnowledgeArticle

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the article associated with the feedback response.

### KnowledgeArticleUrl

- **Type:** url
- **Properties:** Filter, Sort
- **Description:** The URL of the article version associated with the feedback response.

### KnowledgeArticleVersion

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** The version of the article associated with the feedback response.

### KnowledgeArticleVersionTitle

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The title of the article version associated with the feedback response.

### LastReferencedDate

- **Type:** dateTime
- **Properties:** Filter, Nillable, Sort
- **Description:** The date when the feedback record was last accessed or referenced.

### LastViewedDate

- **Type:** dateTime
- **Properties:** Filter, Nillable, Sort
- **Description:** The date when the feedback record was last viewed.

### LinkedArticleEntityId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Internal entity that links a Knowledge article version and survey invitation.

This field is a relationship field.
- **Relationship name:** LinkedArticleEntity
- **Relationship type:** relationship
- **Refers to:** [LinkedArticle](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-linkedarticle.html)

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** A unique name automatically assigned to the Knowledge article feedback when it's created. You can't change the format or value of this field.

### OwnerId

- **Type:** reference
- **Properties:** Filter, Group, Sort, Update
- **Description:** The user ID of the article feedback owner.

This field is a polymorphic relationship field.
- **Relationship name:** Owner
- **Relationship type:** relationship
- **Refers to:** [Group](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-group.html), [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### ReviewActionTaken

- **Type:** picklist
- **Properties:** Filter, Group, Sort, Nillable, Update
- **Description:** The review action taken to address the feedback. You can configure the possible values for this picklist field.

### ReviewComment

- **Type:** textArea
- **Properties:** Filter, Nillable, Sort, Update
- **Description:** The review comment provided by the feedback assignee. This is optional. The maximum length is 1,212 characters.

### ReviewCompletionDate

- **Type:** dateTime
- **Properties:** Filter, Nillable, Sort, Update
- **Description:** The date when the review was completed.

### ReviewDueDate

- **Type:** dateTime
- **Properties:** Filter, Nillable, Sort, Update
- **Description:** The due date for completing the feedback review.

### ReviewStatus

- **Type:** picklist
- **Properties:** Filter, Group, Sort, Nillable, Update
- **Description:** The review status of the feedback. You can configure the possible values for this picklist field.

## Usage

Use this object to query, retrieve, or search for article feedback based on your access level to the articles. You can filter feedback records by Knowledge article, article version, or other criteria.

## SOQL Samples

The SOQL clause queries KnowledgeArticleFeedback records which aren't reviewed.

```
SELECT FeedbackResponseId, IsLiked, KnowledgeArticleVersion
FROM KnowledgeArticleFeedback
WHERE ReviewCompletionDate = NULL 
```

The SOQL clause queries KnowledgeArticleFeedback records for a specific article version.

```
SELECT FeedbackResponseId, IsLiked, KnowledgeArticleVersion, AssignedToId, ReviewStatus
FROM KnowledgeArticleFeedback
WHERE KnowledgeArticleVersion = 'ka0SG00000KSjjRYAT'
```

