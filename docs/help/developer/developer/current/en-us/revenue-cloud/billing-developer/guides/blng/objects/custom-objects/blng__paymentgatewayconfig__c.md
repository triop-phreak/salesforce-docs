---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e0628dcacd31a0115ff5d01ee71cfff3d6377c298e2a9f5ead8fb619e616804d
title: blng__PaymentGatewayConfig__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/billing-developer/guides/blng/objects/custom-objects/blng__paymentgatewayconfig__c.md
canonical_url: https://developer.salesforce.com/docs/revenue/billing-developer/guide/blng__paymentgatewayconfig__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8936e6a059dd16a70dcd1f2b472de2d18e6faa382347f554735961cef66902a5
products:
  - Salesforce Billing
---

# blng__PaymentGatewayConfig__c

Represents the configuration for integrating Salesforce Billing with a payment gateway.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### `CurrencyIsoCode`

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The three-letter ISO 4217 currency code associated with the invoice when multiple currencies are enabled.

### `Name`

**Type:** string

**Properties:** Create, Defaulted on create, Filter, Group, idLookup, Sort, Update

**Description:** Required. The name of the payment gateway configuration.

### `SetupOwnerId`

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The ID of the owner of the payment gateway configuration.

This field is a polymorphic relationship field.

**Relationship Name:** SetupOwner

**Refers To:** Organization, Profile, User

### `blng__ClassName__c`

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The Apex class name that handles the integration with a specific payment gateway.

