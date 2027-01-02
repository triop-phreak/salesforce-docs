---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d30f8576e3b792e8c6f1fa7147c4fc1be87126d4ff95ec2d3d7f3a5ab3f71aaa
title: Billing Fields on CollectionPlan
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/extended-standard-objects/billing-sforce-api-objects-collectionplan.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/billing-sforce-api-objects-collectionplan.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5ae7367472b762026b1a2837d18ae6f070ff8ffbf77bf86597415dae662bd32a
products:
  - Revenue Cloud
---

# Billing Fields on CollectionPlan

Standard fields extend the CollectionPlan object for use in Billing to represent information about the total invoice balance. This object is available in API version 64.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

You need the Revenue Cloud Billing license, and the Billing Collections and Recovery Specialist permission set to access this object.

**See Also**  

-   [*Industries Common Resources Developer Guide*: CollectionPlan](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_objects_collectionplan.htm)

## Fields

### CurrentQueueId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The queue associated with the collection plan. This value remains after a collection representative takes ownership of the plan. This field is available in API version 69.0 and later. This field is a relationship field.

**Relationship Name:** CurrentQueue

**Refers To:** Group

### TotalInvoiceBalance

**Type:** currency

**Properties:** Filter, Nillable, Sort

**Description:** The sum of all invoice balances for collection plan items associated with the collection plan.

### OverdueRiskIndicator

**Type:** picklist

**Properties:** Create, Filter, Group, Restricted picklist, Sort, Update

**Description:** Indicates the overdue risk level for the collection plan. Available in API version 67.0 and later.

Valid values are:

-   `Low`
-   `Medium`
-   `High`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

**[CollectionPlanChangeEvent](https://developer.salesforce.com/docs/revenue/associated-objects/sforce-api-associated-objects-change-event.md):** Change events are available for the object.

**[CollectionPlanFeed](https://developer.salesforce.com/docs/revenue/associated-objects/sforce-api-associated-objects-feed.md):** Feed tracking is available for the object.

**[CollectionPlanHistory](https://developer.salesforce.com/docs/revenue/associated-objects/sforce-api-associated-objects-history.md):** History is available for tracked fields of the object.

**[CollectionPlanShare](https://developer.salesforce.com/docs/revenue/associated-objects/sforce-api-associated-objects-share.md):** Sharing is available for the object.

