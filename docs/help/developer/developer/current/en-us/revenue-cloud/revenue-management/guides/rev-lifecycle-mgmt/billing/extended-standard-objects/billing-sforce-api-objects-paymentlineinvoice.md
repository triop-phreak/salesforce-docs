---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7a36ff37bd9a458a8bec51b54eb50ac2e58deef92cd2e5da5d86c84cde90af55
title: Billing Fields on PaymentLineInvoice
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/extended-standard-objects/billing-sforce-api-objects-paymentlineinvoice.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/billing-sforce-api-objects-paymentlineinvoice.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 33ed9af6e534f8e3bb134e4b1f97ce21ae7a6a899d81f936da0986840084d872
products:
  - Revenue Cloud
---

# Billing Fields on PaymentLineInvoice

Standard fields extend the PaymentLineInvoice object for use in Billing to represent information about legal entities and legal entity accounting periods. This object is available in API version 64.0 and later.

## Supported Calls

`create()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules

You need the Revenue Cloud Billing license, and the Payment Admin permission set or the Payment Operations User permission set to access this object.

**See Also**  


-   [*Object Reference for the platform*: PaymentLineInvoice](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_paymentlineinvoice.htm)

## Fields

### LegalEntityAccountingPeriodId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The legal entity accounting period related to the payment line invoice.

This field is a relationship field.

**Relationship Name:** LegalEntityAccountingPeriod

**Refers To:** LegalEntyAccountingPeriod

### LegalEntityId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The legal entity related to the payment line invoice.

This field is a relationship field.

**Relationship Name:** LegalEntity

**Refers To:** LegalEntity

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

**[PaymentLineInvoiceHistory](https://developer.salesforce.com/docs/revenue/associated-objects/sforce-api-associated-objects-history.md):** History is available for tracked fields of the object.

