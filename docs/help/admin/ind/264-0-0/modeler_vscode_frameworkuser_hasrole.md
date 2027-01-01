---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e07c779ca6e70965fa9c7ea11a6842676dce79b4b139ab3e6fac2c67f163c9c8
title: hasRole(role)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_frameworkuser_hasrole.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_frameworkuser_hasrole.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7d6b00885d8ed29f647a9dd9a0365d4931c049b450ef27f75d4fc1fc9a656857
description: This function accepts a role name string and checks whether it is among the known roles of the current application user.
products:
  - Consumer Goods
release: "264"
---
# hasRole(role)

This function accepts a role name string and checks whether it is among the known roles of the current application user.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

The input parameter role is a string.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_warning.png)

Warning This method is customizable. However, we neither recommend that you customize this method nor we support this feature.

## Sample Code

```
var bHasRole = user.hasRole("MobileDSDDriver");
```