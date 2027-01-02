---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aeae3ebc5b972c844a70a4fef898e108f0bc9180cfe9e56d952cbe2c24d31023
title: Billing Fields on AssetActionSource
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/extended-standard-objects/billing-sforce-api-objects-assetactionsource.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/billing-sforce-api-objects-assetactionsource.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b5e2651b00c97b58c1eba957cc8f021ee18a18b8cbab85571632e31a0ef71c01
products:
  - Revenue Cloud
---

# Billing Fields on AssetActionSource

Standard fields extend the AssetActionSource object for use in Billing to represent information about the billing term.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`

## Special Access Rules

You need the Revenue Cloud Billing license, and the Billing Admin permission set or the Billing Operations User permission set to access this object.

## Fields

### BillingTerm

**Type:** int

**Properties:** Defaulted on create, Filter, Group, Nillable, Sort

**Description:** The number of billing frequency units to combine into a billing period item. Available in API version 68.0 and later.

