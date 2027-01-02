---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9bb6bf3197c25534660e627c7b9410a1647456ac0e223502514be79d3f1ae04b
title: blng__BillingPrefix__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/billing-developer/guides/blng/objects/custom-objects/blng__billingprefix__c.md
canonical_url: https://developer.salesforce.com/docs/revenue/billing-developer/guide/blng__billingprefix__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 344595d5a38699ef08a2cac45b1bb61c3da11b304179beca0e6fb3fddaa241c9
products:
  - Salesforce Billing
---

# blng__BillingPrefix__c

Represents a prefix that can be appended to billing-related records for storage purposes.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### `CurrencyIsoCode`

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The three-letter ISO 4217 currency code associated with the billing prefix record when multiple currencies are enabled.

### `Name`

**Type:** string

**Properties:** Create, Defaulted on create, Filter, Group, idLookup, Nillable, Sort, Update

**Description:** The name of the billing prefix.

### `SetupOwnerId`

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The ID of the record owner.

This field is a polymorphic relationship field.

**Relationship Name:** SetupOwner

**Refers To:** Organization, Profile, User

### `blng__BarPrefix__c`

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** A prefix value of barcodes.

### `blng__DotPrefix__c`

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** A prefix value of dots.

### `blng__RawPrefix__c`

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** A raw prefix value.

