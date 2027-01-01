---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 06a6975a159706d2e1e5e1efd7673fa7bee5deccc06d76b4fc560faed7b67de9
title: printerReprint()
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_frameworkapi_print_printerreprint.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_frameworkapi_print_printerreprint.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0ee74fe4e228f0c001ed77eef3fce65cd1c68bf494032acf90db23b561c3198f
description: Use this function to reprint all the items or just failed items in the queue based on the reprintAll parameter.
products:
  - Consumer Goods
release: "264"
---
# printerReprint()

Use this function to reprint all the items or just failed items in the queue based on the `reprintAll` parameter.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

****Parameters****

- `True`: Reprints all items.
- `False`: Reprints only the failed items.

**Returns**

Returns either true or false.