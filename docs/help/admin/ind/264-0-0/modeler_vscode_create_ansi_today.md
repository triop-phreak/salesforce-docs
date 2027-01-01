---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3147522d8ae779a709cb2f73c8adbb93795750604d12a6580cc5090cabab111c
title: createAnsiToday()
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_create_ansi_today.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_create_ansi_today.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6301b4443d6da1eac3c05b69eceec2b2c677bad12358486145d6d0077588e66b
description: This topic describes the createAnsiToday() function.
products:
  - Consumer Goods
release: "264"
---
# createAnsiToday()

This topic describes the createAnsiToday() function.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

## Returns

The date. For example, 2013-09-20.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_example.png)

Example Precalculate maximum delivery date.

`var maxDeliveryDate = Utils.convertAnsiDate2Date(Utils.addDays2AnsiFullDate(Utils.createAnsiToday(),this.getBoOrderMeta().getMaxLeadTime()));`