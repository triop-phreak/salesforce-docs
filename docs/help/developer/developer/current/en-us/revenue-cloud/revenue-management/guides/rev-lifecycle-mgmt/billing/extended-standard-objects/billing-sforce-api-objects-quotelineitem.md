---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 860db868aadb1a6695aa0910ce6498b84d429ab4dbe8b3fcfded496a2f0caff8
title: Billing Fields on QuoteLineItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/extended-standard-objects/billing-sforce-api-objects-quotelineitem.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/billing-sforce-api-objects-quotelineitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d005d14b07e3b221766977d61e5ef9f49e002321e7752f48f094689aa88176b8
products:
  - Revenue Cloud
---

# Billing Fields on QuoteLineItem

Standard fields extend the QuoteLineItem object for use in Billing to represent information about the billing term.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

You need the Revenue Cloud Billing license, and the Billing Admin permission set or the Billing Operations User permission set to access this object.

**See Also**  


-   [*Object Reference for the Salesforce Platform*: QuoteLineItem](https://developer.salesforce.com/docs/atlas.en-us.262.0.object_reference.meta/object_reference/sforce_api_objects_quotelineitem.htm)

## Fields

### BillingReference

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort

**Description:** Reference to original order item for which this amend/renew/cancel record is created.

### BillingTerm

**Type:** int

**Properties:** Create, Defaulted on create, Filter, Group, Nillable, Sort, Update

**Description:** The number of billing frequency units to combine into a billing period item. Available in API version 68.0 and later.

### BillingTreatmentId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Reference to BillingTreatment.

This field is a relationship field.

**Relationship Name:** BillingTreatment

**Refers To:** BillingTreatment

### LegalEntityId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Reference to LegalEntity.

This field is a relationship field.

**Relationship Name:** LegalEntity

**Refers To:** LegalEntity

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

**[QuoteLineItemChangeEvent](https://developer.salesforce.com/docs/revenue/associated-objects/sforce-api-associated-objects-change-event.md):** Change events are available for the object.

**[QuoteLineItemHistory](https://developer.salesforce.com/docs/revenue/associated-objects/sforce-api-associated-objects-history.md):** History is available for tracked fields of the object.

