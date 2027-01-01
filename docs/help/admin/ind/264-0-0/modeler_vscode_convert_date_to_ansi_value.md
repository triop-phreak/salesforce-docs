---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3a0f14681109ae959a77ff4f61d83a50fcbe0a81f7ba841b06cff4294120d330
title: convertDate2Ansi(value)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_convert_date_to_ansi_value.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_convert_date_to_ansi_value.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e5c9563cf573e97344d0fcabb85c7a285a48e0ddfe82d9839499562178ec0231
description: This topic describes the convertDate2Ansi(value) function.
products:
  - Consumer Goods
release: "264"
---
# convertDate2Ansi(value)

This topic describes the convertDate2Ansi(value) function.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

## Returns

The date. For example, 2013-09-20.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_example.png)

Example

```
<Action actionType="LOGIC" name="ConvertToAnsi" call="Utils.convertDate2Ansi">
   <Parameters>
   <Input name="date" value="ProcessContext::DateFrom" />
   </Parameters>
   <Return name="ProcessContext::DateFromAnsi" />
</Action>
```