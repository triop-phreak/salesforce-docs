---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 661c0e2c066dda5c7a2abece2a9630bdf5be08c197d1fca0d9f316f6245f10a9
title: API for Sales Folder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_api_for_sales.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_api_for_sales.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6b04cf91399f401680f0eedafd7ce2f63c90254facd894c3e781f47cd80daae9
description: Sales Folder uses getNumberOfColumns() API method to calculate the number of columns depending on the form factor and the orientation in the same way as the Cockpits. Cockpits are card collections that serve as a landing page for certain business processes or modules. They provide users with a compact view of the most relevant information and can be used as entry points for more details.
products:
  - Consumer Goods
release: "264"
---
# API for Sales Folder

Sales Folder uses getNumberOfColumns() API method to calculate the number of columns depending on the form factor and the orientation in the same way as the Cockpits. Cockpits are card collections that serve as a landing page for certain business processes or modules. They provide users with a compact view of the most relevant information and can be used as entry points for more details.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

The API method uses the CardHelper class to calculate the number of columns to be rendered. The CardHelper class can only be used from the UI Plugins contract ensuring a consistent look and feel of the Consumer Goods Cloud offline mobile app.

```
getNumberOfColumns: function(width)
```

Gets the number of columns to be used for rendering.

Parameters

Width: This parameter is an optional. If the parameter is given, it calculates the number of columns based on the defined width.

Returns

Returns the number of columns to be used for rendering.