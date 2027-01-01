---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d5d89eb355fa90ef72ceed103ab43be11b8a371eb83f9af16f23f3c0c5e2d8d6
title: createDateByMilliSec()
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_frameworkapi_utils_createdatebymillisec.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_frameworkapi_utils_createdatebymillisec.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 709f2a7851727c07c9ac07a0d99dcd1f25cb3675a3a4a916679db52daf29593a
description: Use this function to create a date based on the specified number for milliseconds. The input value represents milliseconds since 1.1.1970.
products:
  - Consumer Goods
release: "264"
---
# createDateByMilliSec()

Use this function to create a date based on the specified number for milliseconds. The input value represents milliseconds since 1.1.1970.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

**Parameters**

`Milliseconds:` Date in milliseconds. You can calculate milliseconds since 1.1.1970.

**Returns**

Date object.