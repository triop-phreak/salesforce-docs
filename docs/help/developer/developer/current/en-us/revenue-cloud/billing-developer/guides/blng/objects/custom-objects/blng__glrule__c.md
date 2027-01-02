---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aeb5a56c8476ef4e8313f43fe50bc48179dd54c76549ea26452b7b5793915d53
title: blng__GLRule__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/billing-developer/guides/blng/objects/custom-objects/blng__glrule__c.md
canonical_url: https://developer.salesforce.com/docs/revenue/billing-developer/guide/blng__glrule__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 76c8ec5b2533c680f7a9496967f604386769d62f9d05ec29d17f3c0dd16797b7
products:
  - Salesforce Billing
---

# blng__GLRule__c

Represents how transactions are recorded and categorized in the General Ledger (GL).

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### `CurrencyIsoCode`

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The three-letter ISO 4217 currency code associated with the GL when multiple currencies are enabled.

### `LastReferencedDate`

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The timestamp when the current user last accessed a GL rule record indirectly, for example, through a list view or related record.

### `LastViewedDate`

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The timestamp when the current user last viewed a GL rule record. If this value is null, it’s possible that the user only accessed the GL rule record or a related list view (`LastReferencedDate`), but not viewed the GL rule record itself.

### `Name`

**Type:** string

**Properties:** Create, Defaulted on create, Filter, Group, idLookup, Nillable, Sort, Update

**Description:** The name of the GL rule.

### `OwnerId`

**Type:** reference

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Required. The ID of the record owner.

This field is a polymorphic relationship field.

**Relationship Name:** Owner

**Refers To:** Group, User

### `blng__Active__c`

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Required. Indicates whether the GL rule is active (`true`) or not (`false`). To deactivate the GL rule, clear the `Active` checkbox. This setting won't affect past or existing transactions or assignments. The default value is `true`.

### `blng__Notes__c`

**Type:** textarea

**Properties:** Create, Nillable, Update

**Description:** Additional details or comments related to the GL rule.

