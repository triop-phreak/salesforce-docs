---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c29fe63d20f3bfa1f995d2ffed541f10f9ae4de0eac44cca02f73506c345644a
title: CallCtrAgentFavTrfrDest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-callctragentfavtrfrdest.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-callctragentfavtrfrdest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 90fc3a82ed33035db3a469b27d25cac46322e5ad181b3f6e66f859333d39e3e3
products:
  - Salesforce Platform
---

# CallCtrAgentFavTrfrDest

Represents a transfer destination that has been marked (starred) as a favorite in the Omni-Channel softphone by a contact center agent for voice call transfers.

To see a list of transfer destinations that have been marked as favorites in the Omni-Channel softphone, add a participant to the call, click the Phone tab, and select **Favorite** from the Filter dropdown menu. Examples of transfer destination types include agents, contacts, directories, flows, and queues.

## Version

Introduced in API version 55.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### AgentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The unique ID of the contact center agent who marked the transfer destination as a favorite.

This field is a relationship field.
- **Relationship name:** Agent
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### CallCenterId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The unique ID of the contact center from where the agent starred the transfer destination as a favorite.

This field is a relationship field.
- **Relationship name:** CallCenter
- **Relationship type:** relationship
- **Refers to:** [CallCenter](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-callcenter.html)

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the transfer destination record that’s marked as a favorite.

### TransferDestination

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Introduced:** API version 55.0
- **Description:** The unique ID of the transfer destination that’s marked as a favorite. This is an external ID.

