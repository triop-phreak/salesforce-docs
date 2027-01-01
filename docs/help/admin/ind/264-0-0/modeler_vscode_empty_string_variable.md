---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 354b527bf88d585b478ded651a325d036f5bb244140ffd7a6d614f4f858034d9
title: isEmptyString(variable)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_empty_string_variable.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_empty_string_variable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cbe579547efa4063c79df6279ed66d490b011d00e9aa0838f7c5dd487f99989e
description: Returns true if the argument is emptyString, blank, null, or undefined. Otherwise, returns false.
products:
  - Consumer Goods
release: "264"
---
# isEmptyString(variable)

Returns true if the argument is emptyString, blank, null, or undefined. Otherwise, returns false.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

Variable

## Returns

True or false

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_example.png)

Example //Sets original responsible if a call is created in substitution.

```
if(!Utils.isEmptyString(substitutedUsrPKey)) {
me.setResponsiblePKey(substitutedUsrPKey);
} else {
if(Utils.isEmptyString(me.getResponsiblePKey())) {
me.setResponsiblePKey(ApplicationContext().get('user').getPKey());
}
}
```