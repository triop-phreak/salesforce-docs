---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c32de8e36929fe8325b24fb48ba02f1edac77caf4227b92d4ef76005166f0006
title: addDays2AnsiDate(sDate, iDays)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_add_days_two_ansi_dates_date_idays.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_add_days_two_ansi_dates_date_idays.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b89e7ad59dcdf13616fd773cc191bba1c02c7b5d26cbb7263f5b8d71b9fa52d4
description: Adds the given number of days to the given ANSI date.
products:
  - Consumer Goods
release: "264"
---
# addDays2AnsiDate(sDate, iDays)

Adds the given number of days to the given ANSI date.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

- sDate
- iDays

## Returns

None

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_example.png)

Example //Historic products.

```
if (addHistoryItem == 1) {

var dateFrom = Utils.addDays2AnsiDate(commitDate, considerMaxHistoryDays * (-1));

mergeEngineParams.push(this.getDSForHistoricProducts(customerPKey,sdoMetaPKey, dateFrom));

}
```