---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d6a3742edd307940ed74a87eadabbefc0ed763a1389fa9cf256f73fc0c3dd9c0
title: blng__GLAccount__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/billing-developer/guides/blng/objects/custom-objects/blng__glaccount__c.md
canonical_url: https://developer.salesforce.com/docs/revenue/billing-developer/guide/blng__glaccount__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bc69307983d9c9fab16f2202f81cd659e43311c6ad2238f310bfdab6993c8fa9
products:
  - Salesforce Billing
---

# blng__GLAccount__c

Represents the accounting journal entries in a General Ledger (GL) account. You can define both a credit GL account and a debit GL account as endpoints for these entries. These GL accounts, along with all associated records, can later be exported to an external GL bookkeeping system.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### `CurrencyIsoCode`

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The three-letter ISO 4217 currency code associated with the legacy entity when multiple currencies are enabled.

### `LastReferencedDate`

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The timestamp when the current user last accessed a GL account record indirectly, for example, through a list view or related record.

### `LastViewedDate`

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The timestamp when the current user last viewed a GL account record. If this value is null, it’s possible that the user only accessed the GL account record or a related list view (`LastReferencedDate`), but not viewed the GL account record itself.

### `Name`

**Type:** string

**Properties:** Create, Defaulted on create, Filter, Group, idLookup, Nillable, Sort, Update

**Description:** The name of the GL account.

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

**Description:** Required. Indicates whether the GL account is active (`true`) or not (`false`). To deactivate the GL account, clear the `Active` checkbox. This setting won't affect past or existing transactions or assignments. The default value is `true`.

### `blng__GLAccountDescription__c`

**Type:** textarea

**Properties:** Create, Nillable, Update

**Description:** The purpose and usage of a GL account.

### `blng__GLAccountNumber__c`

**Type:** string

**Properties:** Create, Filter, Group, Sort, Update

**Description:** Required. The number that's used to organize the details about the GL account.

### `blng__Notes__c`

**Type:** textarea

**Properties:** Create, Nillable, Update

**Description:** Additional details or comments related to the GL account.

