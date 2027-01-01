---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c1db73e03a1d8b574d81663d7aa0f42cbbb3cc01e839bd96cf1d90d4a87d4c2d
title: getModelerWebServiceVersion()
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_frameworkapi_getmodelerwebserviceversion.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_frameworkapi_getmodelerwebserviceversion.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1929ac5009b481ac957c61b130fd93ea31d042112a5ef0d7df146b4ac96bde0f
description: Gets the web service version details of Consumer Goods Cloud Modeler.
products:
  - Consumer Goods
release: "264"
---
# getModelerWebServiceVersion()

Gets the web service version details of Consumer Goods Cloud Modeler.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

None

## Returns

A JSON object with version details if successful. Returns undefined otherwise.

## Example

```

{
    "name": "mws",
    "title": "Modeler Web Service",
    "version": "18.05.02.40002",
    "build": "18.05.02.40002"
  }
```