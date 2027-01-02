---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6cdd092c3d748e0e87da42233922c93b47eee63b14083a48586bc7c7cb9727ca
title: MktJourneyDcsnSetup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-mktjourneydcsnsetup.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-mktjourneydcsnsetup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e0aaea27240cf0ff6e0e8c22cf577669f614313983795de1ccde6d0ff718180c
products:
  - Salesforce Platform
---
# MktJourneyDcsnSetup

Represents a collection of Marketing Cloud Engagement journeys that you can interact with by using Salesforce Flow in Marketing Cloud.

You can use interaction data from a Marketing Cloud Engagement journey to trigger a Flow, or to configure decision activities in a Flow.

## Version

Introduced in API version 65.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### BusinessUnitId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 65.0
- **Description:** The unique Marketing Cloud business unit ID to use with the collection of journeys‌. This ID is configured in Marketing Cloud, and is different from the Member ID (MID) or Enterprise ID (EID) of your Marketing Cloud Engagement account.

This field is a relationship field.
- **Relationship name:** BusinessUnit
- **Relationship type:** relationship
- **Refers to:** BusinessUnit

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 65.0
- **Description:** A description of the collection of journeys.

### EnterpriseIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 65.0
- **Description:** The Enterprise ID (EID) of your parent Marketing Cloud Engagement account.

### InternalOrganizationId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 65.0
- **Relationship name:** InternalOrganization
- **Relationship type:** relationship
- **Refers to:** InternalOrganization

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** A name for the collection of journeys.

