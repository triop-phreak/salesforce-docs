---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5b3c2048aa99f0f47bcb6f71cf87e5c8878a512dd8fd3628f1d74cb836399767
title: SnippetAssignment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-snippetassignment.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-snippetassignment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: afc50bd22a2e67bddd2aa51692e4cdd166b53c7858756f9abf8cfcfee4a8b61e
products:
  - Salesforce Platform
---
# SnippetAssignment

Represents a relationship between a snippet and a campaign. Assignments are required to use snippet content in Account Engagement emails and email templates. A snippet can be assigned to more than one campaign.

## Version

Introduced in API version 47.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- Snippets are available in Account Engagement business units with the Sales, CRM, or Service permission set license.

## Fields

### ParentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the parent object
- **Relationship name:** Parent
- **Relationship type:** polymorphic
- **Refers to:** [Campaign](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-campaign.html), PardotTenant

### SnippetId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the related snippet record
- **Relationship name:** Snippet
- **Relationship type:** relationship
- **Refers to:** [Snippet](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-snippet.html)

