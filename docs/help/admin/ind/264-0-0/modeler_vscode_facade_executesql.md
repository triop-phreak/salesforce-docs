---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 639cdbc8583523302b723926cad88e8b7a24d1b39e64a2c1722afca9d5d24528
title: executeSQL(dataSource, dataSourceMethod, jsonParams)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_facade_executesql.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_executesql.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: adbdbbad58a3ef6e3b6083384e0cfc4be877770215f2e8975a37733cd1fe5dfb
description: Run a custom non-select SQL statement.
products:
  - Consumer Goods
release: "264"
---
# executeSQL(dataSource, dataSourceMethod, jsonParams)

Run a custom non-select SQL statement.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

dataSource

Type: String

The name of the data source.

dataSourceMethod

Type: String

The name of the method that generates the SQL statement the user wants to run.

jsonParams

Type: JSON

Optional parameters for the SQL statement.

## Return Value

result

Type: SqlResult

The result of the run.