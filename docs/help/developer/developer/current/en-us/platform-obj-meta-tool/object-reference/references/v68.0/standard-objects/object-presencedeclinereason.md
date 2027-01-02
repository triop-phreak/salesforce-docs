---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 99a753cafc29389d81c5985bd457c53ebecae707c72a7917093ec59874b35350
title: PresenceDeclineReason
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-presencedeclinereason.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-presencedeclinereason.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2903384851cafc1407f164450fff86791b410689a215b79526d9d595f7f9ccad
products:
  - Salesforce Platform
---
# PresenceDeclineReason

Represents an Omni-Channel decline reason that agents can select when declining work requests.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. Because changing terms in our code can break current implementations, we maintained this object’s name.

## Version

Introduced in API version 37.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `update()`, `query()`, `retrieve()`

## Special Access Rules
- To access this object, [Omni-Channel](https://help.salesforce.com/articleView?id=omnichannel_intro.htm&type=5) must be enabled.
- As of Spring ’20 and later, only authenticated internal and external users can access this object.

## Fields

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The unique name of the object in the API. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object's name in a managed package and the changes are reflected in a subscriber's organization.

When creating large sets of data, always specify a unique `DeveloperName` for each record. If no `DeveloperName` is specified, performance slows down while Salesforce generates one for each record.

  **note:** Only users with View DeveloperName OR View Setup and Configuration permission can view, group, sort, and filter this field.

### Language

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The language of the [PresenceDeclineReason](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-presencedeclinereason.md).

### MasterLabel

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The label for the [PresenceDeclineReason](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-presencedeclinereason.md).

