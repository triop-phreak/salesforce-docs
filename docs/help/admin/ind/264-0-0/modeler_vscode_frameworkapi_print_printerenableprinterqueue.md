---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 179293887e1d53cce7e59078f6599bc34d81196baafee1132c058332c48d6627
title: printerEnablePrinterQueue()
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_frameworkapi_print_printerenableprinterqueue.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_frameworkapi_print_printerenableprinterqueue.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 802e87bc46f67871d877a92fea0ad8d890403a39415e07b377838fb44b45e6d1
description: Use this function to enable or disable the queuing mechanism in the printer engine. You can set or reset this function by passing either true or false in the parameter.
products:
  - Consumer Goods
release: "264"
---
# printerEnablePrinterQueue()

Use this function to enable or disable the queuing mechanism in the printer engine. You can set or reset this function by passing either true or false in the parameter.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

**Parameters**

- True: Enables the queuing mechanism.
- False: Disables the queuing mechanism.

**Returns**

Returns the current status of the queuing mechanism.