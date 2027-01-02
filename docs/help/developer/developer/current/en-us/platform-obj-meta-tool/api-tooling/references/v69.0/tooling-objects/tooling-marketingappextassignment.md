---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 579f3a635c41848b15cbde379262e0b18475163b4ed3ac79e66643375d88b333
title: MarketingAppExtAssignment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects/tooling-marketingappextassignment.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-marketingappextassignment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3acf9ad7cd8c894ac88804d6d5705f3bd0bc02020f414184bfcffd09aa7bee45
products:
  - Salesforce Platform
---

# MarketingAppExtAssignment

Represents a Marketing App Extension Business Unit assignment, which dictates which Account Engagement business unit the external activity data is available in.

**note:** Pardot is now known as Marketing Cloud Account Engagement. We wish we could snap our fingers to update the name everywhere, but you can expect to see the previous name in a few places, including API references and documentation.

## Version

Introduced in API version 53.0.

## Supported SOAP API Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE`, `GET`, `HEAD`, `PATCH`, `POST`, `Query`

## Special Access Rules
- MarketingAppExtAssignment is available to customers with Account Engagement Plus, Advanced, or Premium editions.

## Fields

### MarketingAppExtensionId

- **Type:** reference
- **Required:** No
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** This is a relationship field. The Marketing App Extension the Business Unit Assignment is associated with. Appears in the UI.
- **Relationship name:** MarketingAppExtension
- **Relationship type:** relationship
- **Refers to:** [MarketingAppExtension](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-marketingappextension.html)

### ParentId

- **Type:** reference
- **Required:** No
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** This is a relationship field. The ID of the Account Engagement business unit. Appears in the UI.
- **Relationship name:** Parent
- **Relationship type:** relationship
- **Refers to:** [PardotTenant](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-pardottenant.html)

