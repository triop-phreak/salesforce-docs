---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 558ec6dba5879a4cdd9a3a48cb4ca7d03b598ef8911a6282087d296d399139c6
title: Billing Fields on CollectionPlanItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/extended-standard-objects/billing-sforce-api-objects-collectionplanitem.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/billing-sforce-api-objects-collectionplanitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1a6d69bcd5c5d54ede3123f2ea6f270fdff307c006dd45da4ba3ed390dabeb92
products:
  - Revenue Cloud
---

# Billing Fields on CollectionPlanItem

Standard fields extend the CollectionPlanItem object for use in Billing to represent information about the invoice balance. This object is available in API version 64.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

You need the Revenue Cloud Billing license, and the Billing Collections and Recovery Specialist permission set to access this object.

**See Also**  


-   [*Industries Common Resources Developer Guide*: CollectionPlanItem](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_objects_collectionplanitem.htm)

## Fields

### InvoiceBalance

**Type:** currency

**Properties:** Filter, Nillable, Sort

**Description:** The balance amount of the invoice associated with the collection plan item.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

**[CollectionPlanItemChangeEvent](https://developer.salesforce.com/docs/revenue/associated-objects/sforce-api-associated-objects-change-event.md):** Change events are available for the object.

**[CollectionPlanItemFeed](https://developer.salesforce.com/docs/revenue/associated-objects/sforce-api-associated-objects-feed.md):** Feed tracking is available for the object.

**[CollectionPlanItemHistory](https://developer.salesforce.com/docs/revenue/associated-objects/sforce-api-associated-objects-history.md):** History is available for tracked fields of the object

