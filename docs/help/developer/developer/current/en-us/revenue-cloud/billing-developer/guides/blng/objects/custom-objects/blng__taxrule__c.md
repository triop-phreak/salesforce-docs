---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ce72487f15d01c71294b6610abc86144c261082a5a0d69b72b902bd6a004d124
title: blng__TaxRule__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/billing-developer/guides/blng/objects/custom-objects/blng__taxrule__c.md
canonical_url: https://developer.salesforce.com/docs/revenue/billing-developer/guide/blng__taxrule__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4c0043008637dba9a34eec73a48e1c41a96feabf3df36073eec414373beadbf0
products:
  - Salesforce Billing
---

# blng__TaxRule__c

Represents how Salesforce Billing processes tax for the transactions. All products that must be billed require a lookup to a tax rule.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### `CurrencyIsoCode`

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The three-letter ISO 4217 currency code associated with the tax rule record when multiple currencies are enabled.

### `LastReferencedDate`

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The timestamp when the current user last accessed a tax rule record indirectly, for example, through a list view or related record.

### `LastViewedDate`

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The timestamp when the current user last viewed a tax rule record. If this value is null, it’s possible that the user only accessed the tax rule record or a related list view (`LastReferencedDate`), but not viewed the tax rule record itself.

### `Name`

**Type:** string

**Properties:** Create, Defaulted on create, Filter, Group, idLookup, Nillable, Sort, Update

**Description:** The name of the tax rule.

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

**Description:** Required. Indicates whether the tax rule is active (`true`) or not (`false`). To deactivate the tax rule, clear the `Active` checkbox. This setting won't affect past or existing transactions or assignments.

The default value is `true`.

### `blng__Notes__c`

**Type:** textarea

**Properties:** Create, Nillable, Update

**Description:** Additional details or comments related to the tax rule.

### `blng__TaxableYesNo__c`

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update

**Description:** Required. Specifies whether the products associated with a tax rule are subject to taxation.

Valid values are:

-   `No`
-   `Yes`

The default value is `Yes`.

