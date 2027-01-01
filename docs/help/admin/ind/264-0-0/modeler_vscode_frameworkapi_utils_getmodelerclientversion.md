---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b2007f1679211999f3b9156b0285388d47eb3b1303de9524437956ad5a319817
title: getModelerClientVersion()
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_frameworkapi_utils_getmodelerclientversion.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_frameworkapi_utils_getmodelerclientversion.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 503259258c82768ecf96004001095cdfc2f92308921d131233d0f6c7e4f7f0fa
description: Use this function to fetch the client version details of Consumer Goods Cloud Modeler.
products:
  - Consumer Goods
release: "264"
---
# getModelerClientVersion()

Use this function to fetch the client version details of Consumer Goods Cloud Modeler.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

None.

## Returns

If the function call is successful it returns a JSON object with version details; else, it returns undefined.

Example

```
{
    "name": "mclnt",
    "title": "Modeler Client",
    "version": "18.05.02.40002",
    "build": "18.05.02.40002"
  }
```