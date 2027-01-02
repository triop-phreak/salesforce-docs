---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e961761b71c00fade106d92416d9d4f75371ef4b82f1c15f5af4d1570888c92b
title: IndexRate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/pricing/pricing-fields-standard-objects/pricing-sforce-api-objects-indexrate.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/pricing-sforce-api-objects-indexrate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ab21a77b16084519dd91de2f7c83812e7ae0aa916ac4ba5372ada887e28a00e9
products:
  - Revenue Cloud
---

# IndexRate

Standard fields extend the IndexRate object for use in Salesforce Pricing to represent information for a given rate. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Region

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Specified the region associated with the given rate.

### UsageType

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Specifies the usage type associated with the given rate.

Possible values are `Pricing`

