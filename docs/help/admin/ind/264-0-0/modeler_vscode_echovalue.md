---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0d726134eae4d53812fcd12e97084dfbfde6c099cc23c094d22730ace544b3fc
title: echo(value)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_echovalue.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_echovalue.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 42c9b7eaafd1ea2703f69de4476d15223b41762413864cdacc72f4d3a3406a78
description: Echo function returns the parameter it receives. It can be called as a Logic type action to write values to the process context.
products:
  - Consumer Goods
release: "264"
---
# echo(value)

Echo function returns the parameter it receives. It can be called as a Logic type action to write values to the process context.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

Input parameter

## Returns

The value of the input parameter.

## Example

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_example.png)

Example

Returns: 3

Utils.echo(i)

Var i = 3