---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 939a9218c01ef1da2d3c3a55a1adf977ab2a53f91e00f1f6da7e47cfdb871772
title: loadObjectAsync(objectClass, pkey)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_bofactory_loadobjectasync.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_bofactory_loadobjectasync.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d6b17fce627fe7f55c293e88afde3822bd61c77bad679e83e94367348699e16b
description: Load a given business object by its PKey.
products:
  - Consumer Goods
release: "264"
---
# loadObjectAsync(objectClass, pkey)

Load a given business object by its PKey.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

- objectClass: String. Type of the business object to be loaded.
- pkey: Pkey. Primary key of the business object.

## Returns

An instance of the given business object.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_example.png)

Example

```
var loadPromise = BoFactory.loadObjectAsync(BO_USERDAILYREPORT,currentDailyReportOverviewItems[idxOverviewItems].getPKey())
```