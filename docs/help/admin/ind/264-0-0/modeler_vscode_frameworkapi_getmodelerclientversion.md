---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4d3136b73c87c36c53107b1be0ca4b5fb93d84f65802fa0f2d91f12d91a638eb
title: getModelerClientVersion()
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_frameworkapi_getmodelerclientversion.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_frameworkapi_getmodelerclientversion.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1a54b410b619a1ed5c38833704fbb1335d50b9c682f42766afa14b32b4e5745d
description: Gets the client version details of Consumer Goods Cloud Modeler.
products:
  - Consumer Goods
release: "264"
---
# getModelerClientVersion()

Gets the client version details of Consumer Goods Cloud Modeler.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

None

## Returns

A JSON object with version details if successful. Returns undefined otherwise.

## Example

```
{
    "name": "mclnt",
    "title": "Modeler Client",
    "version": "18.05.02.40002",
    "build": "18.05.02.40002"
  }
```