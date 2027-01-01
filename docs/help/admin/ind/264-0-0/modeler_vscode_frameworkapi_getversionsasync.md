---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d71a960487833b4757a357fbdd83d3b5c90f08574467b1dd12c0a1e8f235966b
title: getVersionsAsync()
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_frameworkapi_getversionsasync.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_frameworkapi_getversionsasync.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e57c5f661c7b272704dcb0f81e2558241f940de9aa3a7c653fe6ebd9aecccc81
description: Gets the version information of the software components.
products:
  - Consumer Goods
release: "264"
---
# getVersionsAsync()

Gets the version information of the software components.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

None

## Returns

A Promise that is resolved with an array of version details.

## Example

```

[
  {
    "name": "mclnt",
    "title": "Modeler Client",
    "version": "18.05.02.40002",
    "build": "18.05.02.40002"
  },
  {
    "name": "mws",
    "title": "Modeler Web Service",
    "version": "18.05.02.40002",
    "build": "18.05.02.40002"
  },
  {
    "name": "aws",
    "title": "Authentication Web Service",
    "version": "18.05.02.40002",
    "build": "18.05.02.40002"
  },
  {
    "name": "wrkr",
    "title": "Validation Worker",
    "version": "18.05.02.40002",
    "build": "18.05.02.40002"
  },
  {
    "name": "apprt",
    "title": "Application Runtime",
    "version": "18.05.02.40002",
    "build": "18.05.02.40002"
  },
  {
    "name": "gen",
    "title": "Runtime artifacts generator",
    "version": "18.05.02.40002",
    "build": "18.05.02.40002"
  },
  {
    "name": "ids",
    "title": "Identity Service",
    "version": "17.12.4.50003",
    "build": "17.12.4.50003"
  },
  {
    "name": "app",
    "title": "App on device",
    "version": "18.05.02.40002",
    "build": "18.05.02.40002"
  }
]
```