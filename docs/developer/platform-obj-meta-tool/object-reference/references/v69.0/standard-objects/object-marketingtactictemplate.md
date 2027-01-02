---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 27b3aa3fbde9b27fd77f13ebd5a39ae4a3101a37799c85a3017df63a7f5fc801
title: MarketingTacticTemplate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-marketingtactictemplate.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-marketingtactictemplate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0b489cdacc21e8c6cc065a78957aace1b45ec2fdb191d86d16119e9db89312e0
products:
  - Salesforce Platform
---
# MarketingTacticTemplate

Represents a repeatable template used to replicate successful marketing tactics across teams.

## Version

Introduced in API version 68.0.

## Supported Calls

`delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`

## Special Access Rules
- Marketing Planning and Operations must be available to access this object. See [Availability of Marketing Planning and Operations](https://help.salesforce.com/s/articleView?id=mktg.mktg_pln_oper_setup_editions.htm).

## Fields

### BusinessUnitId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the business unit that the marketing tactic template belongs to.

This field is a relationship field.
- **Relationship name:** BusinessUnit
- **Relationship type:** relationship
- **Refers to:** BusinessUnit

### Description

- **Type:** textarea
- **Description:** The description of the marketing tactic template.

### ExternalSystemIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The unique identifier of the marketing tactic template in an external system.

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** The name of the marketing tactic template.

### Status

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Specifies the status of the marketing tactic template.

The default value is `Active`.
- **Possible values:**
  - **Active** — Active (default)
  - **InActive** — InActive
- **Default value:** Active

### Type

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Specifies the type of marketing tactic template.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [MarketingTacticTemplateFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [MarketingTacticTemplateHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [MarketingTacticTemplateShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

