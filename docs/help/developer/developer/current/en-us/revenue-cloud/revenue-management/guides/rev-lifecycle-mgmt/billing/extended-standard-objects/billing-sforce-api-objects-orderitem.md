---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9ffac3b9258385093448323a871ead4cfb6d073723c99f4aad503cb0888ac1d6
title: Billing Fields on OrderItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/extended-standard-objects/billing-sforce-api-objects-orderitem.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/billing-sforce-api-objects-orderitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bf64d9ed7a604d6e7cd6bb5266266dfa6d2595c96702c0c47c9cdeaddbd8be2b
products:
  - Revenue Cloud
---

# Billing Fields on OrderItem

Standard fields extend the OrderItem object for use in Billing to represent information about the billing term.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules

You need the Revenue Cloud Billing license, and the Billing Admin permission set or the Billing Operations User permission set to access this object.

**See Also**  


-   [*Object Reference for the Salesforce Platform*: OrderItem](https://developer.salesforce.com/docs/atlas.en-us.262.0.object_reference.meta/object_reference/sforce_api_objects_orderitem.htm)

## Fields

### BillingReference2

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The reference to the original order item for which this amend, renew, or cancel record is created.

### BillingTreatmentId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The reference to the billing treatment.

This field is a relationship field.

**Relationship Name:** BillingTreatment

**Refers To:** BillingTreatment

### BillingTerm

**Type:** int

**Properties:** Defaulted on create, Filter, Group, Nillable, Sort

**Description:** The number of billing frequency units to combine into a billing period item. Available in API version 68.0 and later.

### LegalEntityId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The reference to the legal entity.

This field is a relationship field.

**Relationship Name:** LegalEntity

**Refers To:** LegalEntity

### NetUnitPrice

**Type:** currency

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The net unit price of the related order item. Available in API version 64.0 and later.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version and later.

**[OrderItemChangeEvent](https://developer.salesforce.com/docs/revenue/associated-objects/sforce-api-associated-objects-change-event.md):** Change events are available for the object.

**[OrderItemFeed](https://developer.salesforce.com/docs/revenue/associated-objects/sforce-api-associated-objects-feed.md):** Feed tracking is available for the object.

**[OrderItemHistory](https://developer.salesforce.com/docs/revenue/associated-objects/sforce-api-associated-objects-history.md):** History is available for tracked fields of the object.

