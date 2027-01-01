---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d9206eceec4ed8acf67cf742cbeb9ae0101a540f67eb7c9eb21e565882da423d
title: convertAnsiTime2Time(value)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_convert_ansi_time_to_time_value.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_convert_ansi_time_to_time_value.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 00915b337b2454a72eb85180784a507b27f46ef43db02f455d8048fd8365d8a6
description: This topic describes the convertAnsiTime2Time(value) function.
products:
  - Consumer Goods
release: "264"
---
# convertAnsiTime2Time(value)

This topic describes the convertAnsiTime2Time(value) function.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

## Returns

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_example.png)

Example

```
var me = this;

if(Utils.convertAnsiTime2Time(me.getWorkTimeFrom()) > Utils.convertAnsiTime2Time(me.getWorkTimeThru())){

var newError;

newError = { "level":"error",

objectClass": "BoUserDailyReport",

messageID": "CgcUsrDailyReportWorkTimeFromGreaterThru"

};

messageCollector.add(newError);
```