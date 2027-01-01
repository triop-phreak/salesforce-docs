---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 57d11fca67ac60a2ae5da5cd0a56e9d3af99891aceb7847ca54b5ae1e0680654
title: setFilter(fieldName, value, operator)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_modeler_listobject_set_filter.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_modeler_listobject_set_filter.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dd11e01d7df03fd0bf8c17a9015899eeb3260144b52bcf4aa239414b80401f9d
description: Filters the list object based on a filter property value and the operator specified.
products:
  - Consumer Goods
release: "264"
---
# setFilter(fieldName, value, operator)

Filters the list object based on a filter property value and the operator specified.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

- fieldName: Refers to the property name in the list object based on which you want to perform the filtering.
- value: Refers to the actual value of the property that is used for filtering. This value is case-sensitive for strings and toggle IDs.
- operator: Indicates the possible comparison operators available for filtering. For more information, see the Operators Supported section.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_important.png)

Important For more information about using the setFilter() function, see the important guidelines.