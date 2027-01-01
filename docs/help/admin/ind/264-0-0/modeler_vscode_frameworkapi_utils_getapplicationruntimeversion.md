---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 094b8aff416e5393a02b2e1077b78ff8ec72db56f7b8c81b4d74b05cb724c635
title: getApplicationRuntimeVersion()
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_frameworkapi_utils_getapplicationruntimeversion.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_frameworkapi_utils_getapplicationruntimeversion.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ca1db04725a548634c36361e8f46fb45656e4262a29917c5094b271c16f37495
description: Use this function to fetch the application’s run time version details. This function matches the Modeler Update Package (MUP) installed on the used Modeler environment.
products:
  - Consumer Goods
release: "264"
---
# getApplicationRuntimeVersion()

Use this function to fetch the application’s run time version details. This function matches the Modeler Update Package (MUP) installed on the used Modeler environment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

None.

## Returns

If the function call is successful, it returns a JSON object with version details; else, it returns undefined.

Example

```
{
    "name": "apprt",
    "title": "Application Runtime",
    "version": "18.05.02.40002",
    "build": "18.05.02.40002"
  }
```