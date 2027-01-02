---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 717384d94ca61c2d054395ee7bf293975804ab3cffefd66e14ca2c4b35d41957
title: CallCenterRoutingMap
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-callcenterroutingmap.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-callcenterroutingmap.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 58cc5d74474daef72bdb26ba08df42539e199a7bb19580dbbc56cd7cf23f59e9
products:
  - Salesforce Platform
---

# CallCenterRoutingMap

Stores a mapping between a user or queue in a Salesforce org to a user or queue in an external system’s call center.

## Version

Introduced in API version 52.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- Access to standard objects requires Salesforce admin privileges or the Customize Application permission.
- Access to call center routing map records requires Salesforce Voice Contact Center Admin, Salesforce Voice Contact Center Admin (Partner Telephony), Salesforce Voice Contact Center Supervisor, or Manage Call Centers permission.

## Fields

### CallCenterId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Reference to a call center.

This is a relationship field.
- **Relationship name:** CallCenter
- **Relationship type:** relationship
- **Refers to:** [CallCenter](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-callcenter.html)

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The developer name is a combination of the Salesforce user ID or queue name, and the call center ID, with an underscore between these two values.

- `[SALESFORCE_USER_ID]_[CALL_CENTER_ID]`
- `[SALESFORCE_QUEUE_NAME]_[CALL_CENTER_ID]`

### ExternalId

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Unique identifier for the external system’s user or queue.

### Language

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The language of the MasterLabel.

### MasterLabel

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The master label of the CallCenterRoutingMap.

### QuickConnect

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 54.0
- **Description:** The Amazon Connect QuickConnectId ARN used to determine agent availability for Omni-Channel call transfers.

This is a polymorphic relationship field.

### ReferenceRecordId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Lookup field to a Salesforce user or queue.

This is a polymorphic relationship field.
- **Relationship name:** ReferenceRecord
- **Relationship type:** polymorphic
- **Refers to:** Queue, [Skill](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-skill.html), [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

