---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e3e2b40278eb8490f180f4187a7be3a7f51acd7a876756efe1d2654a1b3f4ebb
title: addDays2AnsiFullDate(sDate, iDays)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_add_days_two_ansi_full_dates_date_iday.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_add_days_two_ansi_full_dates_date_iday.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2fafcb896e471300b8b63de7d725561b63222f3d897b2e0dd80541410108ed87
description: Adds the given number of days to the given ANSI date. Result also contains time information.
products:
  - Consumer Goods
release: "264"
---
# addDays2AnsiFullDate(sDate, iDays)

Adds the given number of days to the given ANSI date. Result also contains time information.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

- sDate
- iDays

## Returns

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_example.png)

Example //Precalculate max delivery date.

`var maxDeliveryDate = Utils.convertAnsiDate2Date(Utils.addDays2AnsiFullDate(Utils.createAnsiToday(), this.getBoOrderMeta().getMaxLeadTime()));`