---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a2b21323f00032d37e3f78ec215d0a2dd0243e8f32dfc32812de2503df216893
title: isDefined(variable)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_defined_variable.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_defined_variable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d6e81b2c68a27b57749130d8f1c95401efc2e9345d528ba65584335b5f1e9910
description: Returns false if the argument is null or undefined. Otherwise, returns true.
products:
  - Consumer Goods
release: "264"
---
# isDefined(variable)

Returns false if the argument is null or undefined. Otherwise, returns true.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

Variable

## Returns

True or false.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_example.png)

Example

```
<Parameters>
  <MethodInput name="reasonCode"type="Object" />
</Parameters>
 <Code language="JavaScript"><![CDATA[
 if(Utils.isDefined(reasonCode)) {
 this.setReasonCode(reasonCode);
 }
```