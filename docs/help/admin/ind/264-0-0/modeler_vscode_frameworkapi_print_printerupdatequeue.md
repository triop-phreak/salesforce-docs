---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3ea784b3d88ed983dfad12810e96876d616396630b004b8a1e7cbdde8ed0d94a
title: printerUpdateQueue(Name,reportData,numCopies)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_frameworkapi_print_printerupdatequeue.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_frameworkapi_print_printerupdatequeue.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 88c84f6045b8db19089b89bc5afc832537c0b19e4b009247fb73f0e5b6bd54ce
description: Use this function to either add a new report to the queue, remove any report from the queue, or modify the number of copies of any existing report. This function creates a database table if the table does not exist and adds, modifies, or deletes an entry for each report in the database.
products:
  - Consumer Goods
release: "264"
---
# printerUpdateQueue(Name,reportData,numCopies)

Use this function to either add a new report to the queue, remove any report from the queue, or modify the number of copies of any existing report. This function creates a database table if the table does not exist and adds, modifies, or deletes an entry for each report in the database.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

**Parameters**

- `Name`: Name of the report.
- `reportData`: Data that you want to print.
- `numCopies`: Number of copies that you want to print.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_note.png)

Note You require these parameters only for single print.

**Returns**

Returns either true, false, or print in progress based on the current state.