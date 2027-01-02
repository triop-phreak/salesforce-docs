---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3986b3f20df50465232c3ade1bc0d2fd6a7c87e153f311de771c05c293578e68
title: Billing Fields on ExpressionSet
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/extended-standard-objects/billing-sforce-api-objects-expressionset.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/billing-sforce-api-objects-expressionset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0f8938a9e75ef9d7e364cf2f9553fa32c4f081d2ff8440c5cb6c8b10baad6c67
products:
  - Revenue Cloud
---

# Billing Fields on ExpressionSet

Standard fields extend the ExpressionSet object for use in Billing. These fields represent information about an expression set that performs a series of calculations by using lookups and user-defined variables and constants to calculate taxes. This object is available in API version 66.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### UsageType

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update

**Description:** Required. The Revenue Standard Tax Calculation value that’s using the expression set to calculate taxes.

