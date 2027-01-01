---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 37cd19b5789fb19d3caf5bf39fdf733e9e6d39684d651cfc33101de395f6bcd6
title: updateProperties(data)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_frameworkapi_model_updatepropertiesdata.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_frameworkapi_model_updatepropertiesdata.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7c4b2527519a74b3733707f35ab16d637c6abd675a40076160f35e6a20bc9b99
description: This function updates the model's simple properties with the given values. Doesn’t modify the object’s status.
products:
  - Consumer Goods
release: "264"
---
# updateProperties(data)

This function updates the model's simple properties with the given values. Doesn’t modify the object’s status.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

Data: JSON. JSON structure of the type {<propertyName1>: <value1>, … , <propertyNameN>:<valueN>}.

## Example

`me.updateProperties(jsonQuery);`