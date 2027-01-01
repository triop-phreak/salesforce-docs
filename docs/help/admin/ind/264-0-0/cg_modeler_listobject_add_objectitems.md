---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6732d00cbdcbfeea85a4e330a957a040aac038ea92f447b947464bc57a6c3283
title: addObjectItems(objectList)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_modeler_listobject_add_objectitems.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_modeler_listobject_add_objectitems.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 27c176536fe4b9b96068f80a7cff332eec6b0dcf86b1a407aa9975364e8fab43
description: Adds the given items to the internal object list.
products:
  - Consumer Goods
release: "264"
---
# addObjectItems(objectList)

Adds the given items to the internal object list.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

objectList: Array. List of object items.

```
// Add new Item to ListObject
me.addObjectItems([liBpaAddress]);
```