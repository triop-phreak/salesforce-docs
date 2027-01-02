---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ce6fc6eab4b0c67f64b69ed95b9c5682f232724703f3bd7b18a652d5b513547a
title: Shopping Cart Event Type DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/dmos/c360dm-shopping-cart-event-type-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-shopping-cart-event-type-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b21b084b97d371e3218cf9348a5521bed2c6debb2e43ce4772c06799e60e5e74
products:
  - Data 360
---
# Shopping Cart Event Type DMO

The Shopping Cart Event Type DMO represents a customer interaction with a shopping cart on a commerce site.

## Object API Name

`ssot__ShoppingCartEventType__dlm`

## Category

Other

## Primary Subject Area

Sales Order

## Primary Key

Shopping Cart Event Type ID (`ssot__Id__c`)

## Relationships

There are no relationships related to this DMO.

## All Fields

| Field Name                  | Field API Name                    | Description                                                                                                                                                           | Data Type |
| --------------------------- | --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| Data Source                 | `ssot__DataSourceId__c`           | A reference ID for the logical name for a system that is the source of records identified by external record ID.                                                      | text      |
| Data Source Object          | `ssot__DataSourceObjectId__c`     | A reference ID for the logical name of the object where this record came from, whether that is a name of a cloud storage file or another connector’s external object. | text      |
| Internal Organization       | `ssot__InternalOrganizationId__c` | A reference ID to the business unit or other internal organization that owns the business account.                                                                    | text      |
| Name                        | `ssot__Name__c`                   | The name of the shopping cart event type, for example added product to cart, cart viewed, or product removed from cart.                                               | text      |
| Shopping Cart Event Type ID | `ssot__Id__c`                     | A unique ID used as primary key for the Shopping Cart Event Type DMO.                                                                                                 | text      |
