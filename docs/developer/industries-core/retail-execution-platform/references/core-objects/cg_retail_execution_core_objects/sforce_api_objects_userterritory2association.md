---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f22209ad30c13e1b013434facacf94a7d8534551ad730c1a958215aebd754184
title: UserTerritory2Association
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/sforce_api_objects_userterritory2association.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_userterritory2association.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ce6adee20e3731229834c2b7419f75cf6d4151e0c1e71f4486004e62a76c4f2b
products:
  - Consumer Goods
---
# UserTerritory2Association

Represents an association (by assignment) between a territory and a user record.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### IsActive

**Type:** boolean

**Properties:** Defaulted on create, Filter, Group, Sort

**Description:** Indicates whether the user is active ( true ) or inactive ( false ) in the given territory.

### RoleInTerritory2

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The role of the user in a territory. Possible values are: Owner, Administrator, Sales Rep. Label is Role in Territory .

### Territory2Id

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** The ID of the territory that the user is assigned to.

This is a relationship field.

**Relationship Name:** Territory2

**Relationship Type:** Lookup

**Refers To:** Territory2

### UserId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** The ID of the user who is assigned to the territory.

This is a relationship field.

**Relationship Name:** User

**Relationship Type:** Lookup

**Refers To:** User
