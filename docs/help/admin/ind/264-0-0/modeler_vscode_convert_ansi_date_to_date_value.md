---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 598ef93dd14f730ff67f8feac2ca236ebe0b61147d0729d4453afe6ecd567eb6
title: convertAnsiDate2Date(value)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_convert_ansi_date_to_date_value.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_convert_ansi_date_to_date_value.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1165ce3bad551d6c5cee4629350640bda83841d590e2dde73fec316f00949276
description: This topic describes the convertAnsiDate2Date(value) function.
products:
  - Consumer Goods
release: "264"
---
# convertAnsiDate2Date(value)

This topic describes the convertAnsiDate2Date(value) function.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

Value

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