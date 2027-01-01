---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: de0eb2aab76b2e379c7e02cfda97667bf68669ccb04ee3eca287ea98f2c6acc8
title: orderBy({Object}parameters)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_modeler_listobject_orderby_objectparam.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_modeler_listobject_orderby_objectparam.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 685b5fcb4d84e069ea6575a341ba030b851fe4be1c418f61bcc0d009c24e560d
description: Sorts the list items according to the given sort parameters.
products:
  - Consumer Goods
release: "264"
---
# orderBy({Object}parameters)

Sorts the list items according to the given sort parameters.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

{Object} parameters: Sorts parameters of the form {"sortKey1": <direction>, "sortKey2":<direction>, ... }, where direction can be:

- ASC: Ascendant
- DESC: Descendant

## Returns

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_example.png)

Example

```
this.orderBy({ "customerName": "ASC", "dateFrom": "DESC" });
```