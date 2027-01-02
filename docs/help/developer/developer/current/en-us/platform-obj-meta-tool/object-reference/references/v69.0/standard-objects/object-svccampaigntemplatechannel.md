---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ec9a60fdec1bb0645765882124177c62c7a868854bb5964705a908bc2176b798
title: SvcCampaignTemplateChannel
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-svccampaigntemplatechannel.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-svccampaigntemplatechannel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8c093f4b650d770b6e052fe87d75619ca82ab42806838afac26d5f1337b8d62f
products:
  - Salesforce Platform
---
# SvcCampaignTemplateChannel

## Version

Introduced in API version 68.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### Body

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### ChannelType

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update

### DomainUrl

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the Service Campaign Template Channel.

### NetworkId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Relationship name:** Network
- **Relationship type:** relationship
- **Refers to:** [Network](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-network.html)

### ServiceCampaignTemplateId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Relationship name:** ServiceCampaignTemplate
- **Relationship type:** relationship
- **Refers to:** [ServiceCampaignTemplate](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-servicecampaigntemplate.html)

### TargetPageReference

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### Title

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update

