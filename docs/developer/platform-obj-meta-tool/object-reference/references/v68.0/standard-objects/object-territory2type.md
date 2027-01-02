---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 71c4857d87b659f174f7bf1692969dda29e4b8aaae352c4de8fc4ff6da654bd2
title: Territory2Type
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-territory2type.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-territory2type.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d03fe148cd5f1e33e6eaeca76761b24430cfc482f58e0ba1d387e60881a3cb6e
products:
  - Salesforce Platform
---
# Territory2Type

Represents a category for territories (Territory2). Every Territory2 must have a Territory2Type.

## Version

Introduced in API version 30.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- Standard and partner users can access this object.

## Fields

### Description

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The description of the territory type.

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Required. The unique name of the object in the API. This name can contain only underscores and alphanumeric characters and must be unique in your organization. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. The field label in the user interface is `Territory Type Name`.

When creating large sets of data, always specify a unique `DeveloperName` for each record. If no `DeveloperName` is specified, performance slows down while Salesforce generates one for each record.

  **note:** Only users with View DeveloperName OR View Setup and Configuration permission can view, group, sort, and filter this field.

### Language

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The language of the label in the user interface.

### MasterLabel

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Required The user interface label for the territory type.

### Priority

- **Type:** int
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Required. Used for Filter-Based Opportunity Territory Assignment (Pilot in Spring ’15 / API version 33). Lets you specify a priority for a territory type. For opportunity assignments, the filter examines all territories assigned to the account that the opportunity is assigned to. The account-assigned territory whose territory type priority is highest is then assigned to the opportunity. The `priority` field value on each territory type must be unique. Further, if there are multiple territories with the same territory type (and therefore the same priority) assigned to the account, no territory is assigned to the opportunity.

