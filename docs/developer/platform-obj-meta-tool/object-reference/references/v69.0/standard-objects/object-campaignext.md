---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: da3b2970662fd75ac2831dfd74e2b4c8fa0782ac5d9eb50fc12a419ada139057
title: CampaignExt
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-campaignext.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-campaignext.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 96c9fb44ba0870bbf0ba026e48cc2e925419d01aa71464f7db006e5621f2a08b
products:
  - Salesforce Platform
---

# CampaignExt

Represents a campaign's extended configuration, capturing its association with a marketing program and its governance and review status.

## Version

Introduced in API version 68.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- Marketing Planning and Operations must be available to access this object. See [Availability of Marketing Planning and Operations](https://help.salesforce.com/s/articleView?id=mktg.mktg_pln_oper_setup_editions.htm).

## Fields

### ApprovalStatus

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Specifies the current approval state of the campaign.
- **Possible values:**
  - **APPROVED** — APPROVED
  - **DRAFT** — DRAFT
  - **PENDING** — PENDING
  - **REJECTED** — REJECTED

### CampaignId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the campaign associated with this extension.

This field is a relationship field.
- **Relationship name:** Campaign
- **Relationship type:** relationship
- **Refers to:** [Campaign](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-campaign.html)

### MarketingProgramId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the marketing program associated with the campaign.

This field is a relationship field.
- **Relationship name:** MarketingProgram
- **Relationship type:** relationship
- **Refers to:** [MarketingProgram](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-marketingprogram.html)

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the campaign extension.

### ReviewExecutionStatus

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Specifies the status of the review execution.
- **Possible values:**
  - **COMPLIANT** — COMPLIANT
  - **NON_COMPLIANT** — NON_COMPLIANT — Non-Compliant
  - **PENDING** — PENDING

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [CampaignExtOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [CampaignExtShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

