---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5e1320b7dda12a806ffaa0d620312aeab04ace7c5ada2fd7226b97287764da1c
title: Utils.helper.ExternalFileUtils
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_helper_externalfileutils.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_helper_externalfileutils.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d9d3b5604097efa0bdd164a7208f460d2043c51daa658bea00eaa6cd8f7ca65a
description: Framework uses Utils.helper.ExternalFileUtils, a new utility class, to manage the loading of external libraries in Consumer Goods Cloud Modeler and use it in the UI container on the mobile device.
products:
  - Consumer Goods
release: "264"
---
# Utils.helper.ExternalFileUtils

Framework uses Utils.helper.ExternalFileUtils, a new utility class, to manage the loading of external libraries in Consumer Goods Cloud Modeler and use it in the UI container on the mobile device.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Description

These public methods are used:

- loadExternalJavascriptAsync()
- loadExternalStyling()

## loadExternalJavascriptAsync(Id, Filename)

This method loads and executes a JavaScript file and registers it with the given ID. The method doesn’t need to reload if it’s called again by using the same parameters.

## Parameters

id- ID of the external library that’s defined in the Modeler.

fileName- Name of the file to load including any subfolders.

## loadExternalStyling(id, fileName)

This method imports and loads a .css file and registers it with the given ID. The method doesn’t need to reload if it’s called again by using the same parameters.

## Parameters

id- ID of the external library that’s defined in the Modeler.

fileName- Name of the file to load including any subfolders.