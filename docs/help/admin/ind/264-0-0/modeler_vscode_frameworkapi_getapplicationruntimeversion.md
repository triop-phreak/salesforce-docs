---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: da74f540884de85c97b9a2b405b8ec30ca47c859c1f65cb75f204298888529eb
title: getApplicationRuntimeVersion()
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_frameworkapi_getapplicationruntimeversion.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_frameworkapi_getapplicationruntimeversion.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fcc26745fe5ac41022ab954122ec690074682093e0fbad1d49076163a25c0ca2
description: Gets the application runtime version details. This matches the MUP installed on the used Modeler environment.
products:
  - Consumer Goods
release: "264"
---
# getApplicationRuntimeVersion()

Gets the application runtime version details. This matches the MUP installed on the used Modeler environment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

None

## Returns

A JSON object with version details if successful. Returns undefined otherwise.

## Example

```
{
    "name": "apprt",
    "title": "Application Runtime",
    "version": "18.05.02.40002",
    "build": "18.05.02.40002"
  }
```