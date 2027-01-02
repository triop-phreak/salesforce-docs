---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f493a64225a39e942cf59674319332fe44da48fd3c3cff0b8da88f4f62fc05b7
title: ServiceCampaignTemplate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-servicecampaigntemplate.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-servicecampaigntemplate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 74474dcaa53975feadb120c571363dc33bd0c73cf43ee13d398ca1f11b336ab6
products:
  - Salesforce Platform
---
# ServiceCampaignTemplate

## Version

Introduced in API version 66.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CampaignActionInstruction

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### CampaignTemplateId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Relationship name:** CampaignTemplate
- **Relationship type:** relationship
- **Refers to:** CampaignTemplate

### DefaultEmailManagedContentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Relationship name:** DefaultEmailManagedContent
- **Relationship type:** relationship
- **Refers to:** [ManagedContent](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-managedcontent.html)

### DefaultRelatedServiceDefId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Relationship name:** DefaultRelatedServiceDef
- **Relationship type:** relationship
- **Refers to:** [Product2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-product2.html)

### DefaultRelatedServiceUrl

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### Description

- **Type:** textarea
- **Properties:** Create, Filter, Group, Sort, Update

### EmailCommunicationSubscriptionId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Relationship name:** EmailCommunicationSubscription
- **Relationship type:** relationship
- **Refers to:** [CommSubscription](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-commsubscription.html)

### ExternalFieldReference

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### FlowVersion

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### MemberCriteria

- **Type:** textarea
- **Properties:** Create, Nillable, Update

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the Proactive Service Scenario.

### NameGenerationDescription

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### NameGenerationFormula

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### OutreachEmailSender

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### ResolutionType

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update

### ServiceAgentPrompt

- **Type:** textarea
- **Properties:** Create, Nillable, Update

### SourceOfOrigin

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update

### Status

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update

### Type

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update

