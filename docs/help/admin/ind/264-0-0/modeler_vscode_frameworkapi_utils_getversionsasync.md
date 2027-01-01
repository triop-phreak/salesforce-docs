---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2f121a8520d235a5b9b2158e855ba341f5219c5355c323fb44f16361d543d71e
title: getVersionsAsync()
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_frameworkapi_utils_getversionsasync.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_frameworkapi_utils_getversionsasync.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b7b5921be0cebb8d911b438322c4f28a99972bb9e1903874f0052e44e53f1a4c
description: Use this function to fetch the version information of software components.
products:
  - Consumer Goods
release: "264"
---
# getVersionsAsync()

Use this function to fetch the version information of software components.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

None.

## Returns

Returns a promise that’s resolved with an array of version details.

Example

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