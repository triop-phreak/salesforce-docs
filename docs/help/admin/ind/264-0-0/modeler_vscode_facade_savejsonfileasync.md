---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 400da5aab06ebc27b22a6a55a7552067c61d3366367d12bd11f3ac7ebe57cec1
title: saveJSONFileAsync(jsonObject, compressed)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_facade_savejsonfileasync.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_savejsonfileasync.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 49f0e1c90cb021ff5811a17baa09b1da901ec51e47477093af22596149aa375d
description: Save JSON content to a file. An optional parameter, compressed, enables the function to compress the JSON object.
products:
  - Consumer Goods
release: "264"
---
# saveJSONFileAsync(jsonObject, compressed)

Save JSON content to a file. An optional parameter, `compressed`, enables the function to compress the JSON object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

jsonObject

The JSON object to be serialized and saved.

compressed

Indicates whether the JSON object must be compressed. It can have two values: `true` or `false`. The default value is `false`. Any value other than `true` is considered as `false`.

## Return Value

The complete path to the folder. For example: "folder\\20140904163133.json".

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_note.png)

Note The optional parameter, `compressed`, is only applicable in Consumer Goods Cloud solution and is supported only on the device. In HESA for Cloud, the parameter is considered as false even if the value passed is true. The method throws an exception when used in CG Cloud with parameter `compressed` as `true`.