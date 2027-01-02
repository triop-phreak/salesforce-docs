---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 575a37d90556034144c35d65b0ad2620783899427e2cbabdf84e3e78e76b42ec
title: blng__TaxConfig__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/billing-developer/guides/blng/objects/custom-objects/blng__taxconfig__c.md
canonical_url: https://developer.salesforce.com/docs/revenue/billing-developer/guide/blng__taxconfig__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cfdfbc894424016b2094fefe01f84778ff6f4cdbe68e5c8f4ba35ef180d74773
products:
  - Salesforce Billing
---

# blng__TaxConfig__c

Represents the tax configuration associated with a billing schedule.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### `CurrencyIsoCode`

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The three-letter ISO 4217 currency code associated with the tax configuration record when multiple currencies are enabled.

### `Name`

**Type:** string

**Properties:** Create, Defaulted on create, Filter, Group, idLookup, Sort, Update

**Description:** Required. The name of the tax configuration.

### `SetupOwnerId`

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The ID of the record owner.

This field is a polymorphic relationship field.

**Relationship Name:** SetupOwner

**Refers To:** Organization, Profile, User

### `blng__ClassName__c`

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The Apex class that handles the tax calculations.

