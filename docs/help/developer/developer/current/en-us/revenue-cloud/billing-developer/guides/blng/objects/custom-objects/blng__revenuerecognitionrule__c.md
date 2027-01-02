---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 810fcb06f70ed03381b026a9f05d12b19b0526be5131b5bffcddbe2a448febc3
title: blng__RevenueRecognitionRule__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/billing-developer/guides/blng/objects/custom-objects/blng__revenuerecognitionrule__c.md
canonical_url: https://developer.salesforce.com/docs/revenue/billing-developer/guide/blng__revenuerecognitionrule__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 14d7a200dbad33279b866da397ffb27f88a59d376348cfd16599dcb4ee7a7dc0
products:
  - Salesforce Billing
---

# blng__RevenueRecognitionRule__c

Represents the creation of a revenue schedule for an invoiced order product or invoice line.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### `CurrencyIsoCode`

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The three-letter ISO 4217 currency code associated with the revenue recognition rule when multiple currencies are enabled.

### `LastReferencedDate`

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The timestamp when the current user last accessed a revenue recognition rule record indirectly, for example, through a list view or related record.

### `LastViewedDate`

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The timestamp when the current user last viewed a revenue recognition rule record. If this value is null, it’s possible that the user only accessed the revenue recognition rule record or a related list view (`LastReferencedDate`), but not viewed the revenue recognition rule record itself.

### `Name`

**Type:** string

**Properties:** Create, Defaulted on create, Filter, Group, idLookup, Nillable, Sort, Update

**Description:** The name of the revenue recognition rule.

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

**Description:** Required. Indicates whether the revenue recognition rule is active (`true`) or not (`false`). To deactivate the revenue recognition rule, clear the **Active** checkbox. This setting won't affect past or existing transactions or assignments. The default value is `true`.

### `blng__CreateRevenueSchedule__c`

**Type:** picklist

**Properties:** Create, Filter, Group, Restricted picklist, Sort, Update

**Description:** Required. The corresponding revenue schedule created for the revenue recognition rule. Valid values are:

-   `No`
-   `Yes`

### `blng__Notes__c`

**Type:** textarea

**Properties:** Create, Nillable, Update

**Description:** Additional details or comments related to the revenue recognition rule.

