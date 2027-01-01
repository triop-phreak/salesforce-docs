---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4b6d1c0183dd3625a9a5e4aa8e0b4fac8842e85130b061d14213f9a3e7b2f484
title: printerGetPrintStatus()
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_frameworkapi_print_printergetprintstatus.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_frameworkapi_print_printergetprintstatus.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a789dc0a22ff1eaab9138b5601e12d61045203faaf48530ca2335a4d0872c2db
description: Use this function to retrieve the status of the last Print command.
products:
  - Consumer Goods
release: "264"
---
# printerGetPrintStatus()

Use this function to retrieve the status of the last Print command.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

The status can be one of these:

- NO\_STATUS
- IN\_PROGRESS
- SUCCESS
- FAILURE
- CANCELLED

****Parameters****

None

**Returns**

Returns either true or false, indicating the status as enabled or disabled, respectively.