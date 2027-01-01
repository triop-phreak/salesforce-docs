---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 725c959bff2575982611e28ae9bdd404c7b12b6945f67a20beaa15af0a523813
title: selectSQL(dataSource, dataSourceMethod, jsonParams)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_facade_selectsql.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_selectsql.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7b41257a8b4d25bae7666d8a844db2500cd12bda87ce65f11aa43b65d947c187
description: Run a custom Select SQL statement.
products:
  - Consumer Goods
release: "264"
---
# selectSQL(dataSource, dataSourceMethod, jsonParams)

Run a custom Select SQL statement.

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

Optional parameters for the SQL statement

## Return Value

result

Type: SqlResult

The result of the run.