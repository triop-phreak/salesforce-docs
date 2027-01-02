---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: abbca34a8ab48fa94b724c28a2fe5b86f783b599c18a36acb1812e2cf4e9a587
title: LinkedArticle
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-linkedarticle.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-linkedarticle.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5d92fc8e03c6f82ed6ce40c1f8a5ce75973dbd25e0124aff0f8b9ad2ea26228f
products:
  - Salesforce Platform
---
# LinkedArticle

Represents a knowledge article that is attached to a work order, work order line item, or work type.

## Version

Introduced in API version 37.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- Knowledge must be enabled in your org. Field Service must be enabled. Only users that have access to the Knowledge article and the parent record linked to it can access this object.
- In Knowledge in Salesforce Classic, only Field Service objects such as Work Order, Work Type, and Work Order Line Item are supported for linked articles. In Lightning Knowledge, other social objects such as Chat, Messaging, Voice Call, and Social Post are supported for linked articles.
- To call `update()` to attach or detach articles, enable the Read user permission on the Knowledge object and the Edit user permission on the object whose article you update. Available in API version 58.0 and later.

## Fields

### KnowledgeArticleId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The ID of the Knowledge article attached to the record. The label in the user interface is Knowledge Article ID.
- **Relationship name:** KnowledgeArticle
- **Relationship type:** relationship
- **Refers to:** [KnowledgeArticle](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-knowledgearticle.html)

### KnowledgeArticleVersionId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The version of the Knowledge article attached to the record. This field lists the title of the attached version and links to the version. The label in the user interface is Article Version.

When you attach an article to a work order, that version of the article stays associated with the work order, even if later versions are published. If needed, you can detach and reattach an article to a work order to link the latest version.
- **Relationship name:** KnowledgeArticleVersion
- **Relationship type:** relationship
- **Refers to:** [KnowledgeArticleVersion](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-knowledgearticleversion.html)

### LinkedEntityId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The ID of the record that the Knowledge article is attached to. The label in the user interface is Linked Record ID.
- **Relationship name:** LinkedEntity
- **Relationship type:** polymorphic
- **Refers to:** [ChangeRequest](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-changerequest.html), [Incident](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-incident.html), [LiveChatTranscript](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-livechattranscript.html), [MessagingSession](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-messagingsession.html), [Problem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-problem.html), [Product2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-product2.html), [ServiceRequest](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-servicerequest.html), [SocialPost](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-socialpost.html), [SurveyInvitation](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-surveyinvitation.html), [SvcCatalogItemDef](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-svccatalogitemdef.html), [VoiceCall](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-voicecall.html), [WorkOrder](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workorder.html), [WorkOrderLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workorderlineitem.html), [WorkType](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-worktype.html)

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The title of the article. The label in the user interface is Article Title.

### Type

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** (Read only) The type of record that the Knowledge article is attached to. For example, work order. The label in the user interface is Linked Object Type.

## Usage

Admins can customize linked articles’ page layouts, fields, validation rules, and more from the Linked Articles page in Setup.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [LinkedArticleChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 62.0.

- [LinkedArticleFeed](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-linkedarticlefeed.md)

- [LinkedArticleHistory](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-linkedarticlehistory.md)

