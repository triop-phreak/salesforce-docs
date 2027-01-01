---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a0d60961a22a8acfe621bc045184c717d893b858d1e3bfd7402e4b353ab072b5
title: printerPrint(Name,reportData,numCopies)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_frameworkapi_print_printerprint.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_frameworkapi_print_printerprint.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1fa24bc870dd77683cef6b2bfb8eef4c6cda059c02a11f908b50444561503271
description: Use this function to print all the items in the queue if the queuing mechanism is enabled. If the mechanism is disabled, this function requires the same parameters as printToPrint() and prints any report that is passed. It goes through the database table and retrieves one report at a time for queuing.
products:
  - Consumer Goods
release: "264"
---
# printerPrint(Name,reportData,numCopies)

Use this function to print all the items in the queue if the queuing mechanism is enabled. If the mechanism is disabled, this function requires the same parameters as `printToPrint()` and prints any report that is passed. It goes through the database table and retrieves one report at a time for queuing.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

- `Name`: Name of the item.
- `reportData`: Data that you want to print.
- `numCopies`: Number of copies that you want to print.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_note.png)

Note These parameters are only required for single print.

**Returns**

Returns either true or false for multiple print and print status for single print.