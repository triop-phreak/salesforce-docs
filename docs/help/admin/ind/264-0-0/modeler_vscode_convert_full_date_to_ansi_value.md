---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2f69eb0cc55bb78fee563185908337d3aa7fb0efe9aec9da74b3bb073357615f
title: convertFullDate2Ansi(value)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_convert_full_date_to_ansi_value.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_convert_full_date_to_ansi_value.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 72438871f650546a5d680073b44737de368a76aea1371c7ed5ed408e79117ae7
description: Converts a date object to the string yyyy-mm-dd hh:mm:ss.
products:
  - Consumer Goods
release: "264"
---
# convertFullDate2Ansi(value)

Converts a date object to the string yyyy-mm-dd hh:mm:ss.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

## Returns

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_example.png)

Example

```
weekDays = 6;
jsDate = Utils.convertAnsiDate2Date(dateFrom);
currentDay = jsDate.getDay() - 1;
//check if sunday and set to 7
if (currentDay === -1) {currentDay = 7; }
//set day to Monday
jsDate.setDate(jsDate.getDate() - currentDay);
dateFrom = Utils.convertFullDate2Ansi(jsDate);
```