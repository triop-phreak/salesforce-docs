---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fa8fb87f3fe623cf238f1b814986726e45355241e0aa4c3575cf83bf9737d2dc
title: AiResearchPromptResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-airesearchpromptresult.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-airesearchpromptresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e17fb52b2b17d84b7f8a423358d28cf283f8fba17e1a14bf7635d049b1ad2473
products:
  - Salesforce Platform
---

# AiResearchPromptResult

## Version

Introduced in API version 63.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AiGenActionItemId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Relationship name:** AiGenActionItem
- **Relationship type:** relationship
- **Refers to:** [AiGenActionItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-aigenactionitem.html)

### CustomPromptTemplateId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Relationship name:** CustomPromptTemplate
- **Relationship type:** relationship
- **Refers to:** GenAiPromptTemplate

### IsToxicityDetected

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Default value:** false

### LatestErrorMessage

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### LatestGenResponseIdRef

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### LatestGenerationDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update

### LatestResult

- **Type:** textarea
- **Properties:** Create, Nillable, Update

### LatestSafetyScore

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update

### LatestStatus

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update

### ReferenceRecordId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Relationship name:** ReferenceRecord
- **Relationship type:** polymorphic
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html), FtestMain, [Opportunity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunity.html), [Lead](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-lead.html), [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html)

### StandardPromptTemplate

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### Version

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 66.0

