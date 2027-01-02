---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 48c7ad7bfde05b9a1e8a4ec7e04a936f811a96e8fc153684453cf2e1cc29d11d
title: blng__PaymentTerms__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/billing-developer/guides/blng/objects/custom-objects/blng__paymentterms__c.md
canonical_url: https://developer.salesforce.com/docs/revenue/billing-developer/guide/blng__paymentterms__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fe52b3c626dfc535cd06379b4acf992e024f470c738642c43fb749d08cd44d8e
products:
  - Salesforce Billing
---

# blng__PaymentTerms__c

Represents the period customers have to pay for an invoiced order product.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### `CurrencyIsoCode`

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The three-letter ISO 4217 currency code associated with the payment term when multiple currencies are enabled.

### `Name`

**Type:** string

**Properties:** Create, Defaulted on create, Filter, Group, idLookup, Sort, Update

**Description:** The name of the payment term.

### `SetupOwnerId`

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The ID of the record owner. This is a polymorphic relationship field.

**Relationship Name:** SetupOwner

**Relationship Type:** Lookup

**Refers To:** Organization, Profile, User

### `blng__NumberOfDays__c`

**Type:** double

**Properties:** Create, Filter, Sort, Update

**Description:** The number of days by which the payment term is due.

