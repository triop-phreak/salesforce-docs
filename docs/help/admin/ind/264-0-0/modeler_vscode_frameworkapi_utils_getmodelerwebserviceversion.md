---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0eb76f4d5bdfe17f13af8cd26db9313d59e17298d50440ffc32375845109f5ef
title: getModelerWebServiceVersion()
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_frameworkapi_utils_getmodelerwebserviceversion.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_frameworkapi_utils_getmodelerwebserviceversion.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7a829b07148722b8e9d941809ce85893827fbf5e08ba7e3e8b48e41ea6fd9149
description: Use this function to retrieve the web service version details of Consumer Goods Cloud Modeler.
products:
  - Consumer Goods
release: "264"
---
# getModelerWebServiceVersion()

Use this function to retrieve the web service version details of Consumer Goods Cloud Modeler.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

None.

## Returns

If the function call is successful it returns a JSON object with version details; else, it returns undefined.

Example

```
{
    "name": "mws",
    "title": "Modeler Web Service",
    "version": "18.05.02.40002",
    "build": "18.05.02.40002"
  }
```