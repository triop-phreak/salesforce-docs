---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ee3f0f7bb8667cfab737ed7b3248099d4c42aeb4e0cb85d22306af275ab8db0c
title: insertQueryIntoAsync(tableName, selectFromDatasourceName, selectParamsJson)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_facade_insertqueryintoasync.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_insertqueryintoasync.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 55f11f7020726a571aa6dbd01964e80d5260acc1bb6e4eac40a2e56d7c650c8e
description: This function inserts the result of SELECT statement executed on the specified data source, using the defined parameters, into the table name.
products:
  - Consumer Goods
release: "264"
---
# insertQueryIntoAsync(tableName, selectFromDatasourceName, selectParamsJson)

This function inserts the result of SELECT statement executed on the specified data source, using the defined parameters, into the table name.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

- `timerid`: is the internal name used to refer to the timer.
- `selectFromDatasourceName`: is the name of the data source on which the SELECT statement is executed.
- `selectParamsJson`: parameters that are used with the SELECT statement

## Returns