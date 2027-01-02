---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 160eee8992787e3fde6fc1964ac8c896120fe52c3adb5518aa3546bf7e6b9e11
title: Billing Fields on RefundLinePayment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/extended-standard-objects/billing-sforce-api-objects-refund-line-payment.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/billing-sforce-api-objects-refund-line-payment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5d40015ca95119fe38e405f34b7969d777a47140815e3e2c56abebc369042989
products:
  - Revenue Cloud
---

# Billing Fields on RefundLinePayment

Standard fields extend the Refund Line Payment object for use in Billing to represent information about accounting periods for legal entities. This object is available in API version 64.0 and later.

## Special Access Rules

You need the Revenue Cloud Billing license, and the Payment Admin permission set or the Payment Operations User permission set to access this object.

## Fields

### LegalEntityAccountingPeriodId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The legal entity accounting period related to the refund.

This field is a relationship field.

**Relationship Name:** LegalEntityAccountingPeriod

**Refers To:** LegalEntityAccountingPeriod

### LegalEntityId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The legal entity related to the refund.

This field is a relationship field.

**Relationship Name:** LegalEntity

**Refers To:** LegalEntity

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

**[RefundLinePaymentHistory](https://developer.salesforce.com/docs/revenue/associated-objects/sforce-api-associated-objects-history.md):** History is available for tracked fields of the object.

