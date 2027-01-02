---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 62b15b5df2f9b780456a60dd8f198c29c01543becf1263f1c3ace69eec84c107
title: AssignmentRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-assignmentrule.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-assignmentrule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ab8b630c795e58df677f4acf92bc4342b0bd0db8ce22a714676cd69387f6e687
products:
  - Salesforce Platform
---

# AssignmentRule

Represents an assignment rule associated with a Case or Lead.

## Version

Introduced in API version 3.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`, `search()`

## Special Access Rules
- - This object is read only. Assignment rules are created, configured, and deleted in the user interface.
- Customer Portal users can’t access this object.

## Fields

### Active

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether this assignment rule is active (`true`) or not (`false`).
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Name of this assignment rule.

### SobjectType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 8.0
- **Description:** Type of assignment rule—Case or Lead.

## Usage

Before creating or updating a new Case or Lead, a client application can query (by name) the AssignmentRule to obtain the ID of the assignment rule to use, and then assign that ID to the `assignmentRuleId` field of the AssignmentRuleHeader. The AssignmentRuleHeader can be set using either SOAP API or REST API.

Assignment rules can also be specified when creating or upserting Case or Lead objects via the Bulk API or the Bulk 2.0 API.

