---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 58e4e28a559f1daacc06e2096e4e8d84e18ee7008895f1f9fc01495e5ad4465a
title: getGeneratorVersion()
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_frameworkapi_getgeneratorversion.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_frameworkapi_getgeneratorversion.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 32e6f341d371964df7db2ee8e8675a903b895a744245f65d987db8dc0bd71ff7
description: Gets the version details of Code Generator that is used to build the run-time artifacts.
products:
  - Consumer Goods
release: "264"
---
# getGeneratorVersion()

Gets the version details of Code Generator that is used to build the run-time artifacts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

None

## Returns

A JSON object with version details if successful. Returns undefined otherwise.

## Example

```
{
    "name": "gen",
    "title": "Runtime artifacts generator",
    "version": "18.05.02.40002",
    "build": "18.05.02.40002"
  }
```