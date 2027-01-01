---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e2d1294a18a856540a80a8c7a22772a32e3d2e44fa6fa3d3373d93b76a20c225
title: getGeneratorVersion()
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_frameworkapi_utils_getgeneratorversion.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_frameworkapi_utils_getgeneratorversion.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7b12d9a47c179b3974c7a833f5eecb52dad6022f9cc97438a90f6979e1a4d793
description: Use this function to retrieve the version details of Code Generator, which is used to build run-time artifacts.
products:
  - Consumer Goods
release: "264"
---
# getGeneratorVersion()

Use this function to retrieve the version details of Code Generator, which is used to build run-time artifacts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

None.

## Returns

If the function call is successful it returns a JSON object with version details; else, it returns undefined.

Example

```
{
    "name": "gen",
    "title": "Runtime artifacts generator",
    "version": "18.05.02.40002",
    "build": "18.05.02.40002"
  }
```