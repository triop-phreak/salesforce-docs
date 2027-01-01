---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 075c32d4bf53c88748b53b464641df9f0128952c76ea4b7d63089604ba25077a
title: setRoles(roles)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_frameworkuser_setroles.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_frameworkuser_setroles.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ed8f150cef169f2c2867c32385c36c77338bd73651e73c4e77c281e7474be4e6
description: Use this function to store the role names that are available in the input parameter of the framework user object.
products:
  - Consumer Goods
release: "264"
---
# setRoles(roles)

Use this function to store the role names that are available in the input parameter of the framework user object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

The allowed formats for the input parameter role are:

- comma-separated string: "role1, role2, role3, ..., rolen"
- array of strings: \["role1", "role2", "role3", ..., "rolen"\]
- a valid role object: {"role1": true, "role2": true, "role3": true ...., "rolen": true}

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_warning.png)

Warning This method is customizable. However, customization isn’t recommended and is not supported.