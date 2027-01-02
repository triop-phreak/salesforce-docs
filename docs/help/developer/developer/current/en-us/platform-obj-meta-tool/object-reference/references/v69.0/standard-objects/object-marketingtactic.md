---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 84f9d9fe49be8bcc7ede28b469103a1180b7d74de0be7209814b04463bb4e9e1
title: MarketingTactic
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-marketingtactic.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-marketingtactic.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4933ac30af3b59379eea89ac05f7daa3623fba44c302f03586c1a78fc71ab9f7
products:
  - Salesforce Platform
---
# MarketingTactic

Represents a single executable unit of work for a campaign or marketing program that combines marketing content with a specific delivery method, such as an email or a social post.

## Version

Introduced in API version 68.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- Marketing Planning and Operations must be available to access this object. See [Availability of Marketing Planning and Operations](https://help.salesforce.com/s/articleView?id=mktg.mktg_pln_oper_setup_editions.htm).

## Fields

### BusinessUnitId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the business unit that the marketing tactic belongs to.

This field is a relationship field.
- **Relationship name:** BusinessUnit
- **Relationship type:** relationship
- **Refers to:** BusinessUnit

### CampaignId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the campaign that the marketing tactic belongs to.

This field is a relationship field.
- **Relationship name:** Campaign
- **Relationship type:** relationship
- **Refers to:** [Campaign](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-campaign.html)

### Description

- **Type:** textarea
- **Properties:** Create, Update
- **Description:** The description of the marketing tactic.

### ExternalSystemIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The unique identifier of the marketing tactic in an external system.

### MarketingProgramId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the marketing program that the marketing tactic belongs to.

This field is a relationship field.
- **Relationship name:** MarketingProgram
- **Relationship type:** relationship
- **Refers to:** [MarketingProgram](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-marketingprogram.html)

### MarketingTacticTemplateId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The ID of the marketing tactic template that was used to create the marketing tactic.

This field is a relationship field.
- **Relationship name:** MarketingTacticTemplate
- **Relationship type:** relationship
- **Refers to:** [MarketingTacticTemplate](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-marketingtactictemplate.html)

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the marketing tactic.

### OverallComplianceStatus

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Specifies the compliance status of the marketing tactic, based on the reviews of all applicable compliance controls.

The default value is `NotStarted`.
- **Possible values:**
  - **Compliant** — Compliant
  - **NotCompliant** — NotCompliant — Not Compliant
  - **NotStarted** — NotStarted (default) — Not Started
- **Default value:** NotStarted

### SourceReferenceId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the campaign or marketing program that the marketing tactic belongs to.

This field is a polymorphic relationship field.
- **Relationship name:** SourceReference
- **Relationship type:** polymorphic
- **Refers to:** [Campaign](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-campaign.html), [MarketingProgram](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-marketingprogram.html)

### Status

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Specifies the status of the marketing tactic.

The default value is `Draft`.
- **Possible values:**
  - **Active** — Active
  - **Complete** — Complete
  - **Draft** — Draft (default)
  - **InActive** — InActive
  - **OnHold** — OnHold — On Hold
- **Default value:** Draft

### Type

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Specifies the type of marketing tactic.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [MarketingTacticFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [MarketingTacticHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [MarketingTacticShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

