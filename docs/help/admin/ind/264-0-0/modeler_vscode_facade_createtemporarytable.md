---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3d9f1a273d18310c39b32c69b96b2310ef6664792f9db47207fb00f67aef9f0f
title: createTemporaryTable(name, columns, indices)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_facade_createtemporarytable.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_createtemporarytable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3937a8cf2130a5ad002eb65078d2327c8b0d3909c169ebce5bbc90930c994502
description: Facade.createTemporaryTable(name, columns, indices) allows creation of modeled tables to store data temporarily.
products:
  - Consumer Goods
release: "264"
---
# createTemporaryTable(name, columns, indices)

Facade.createTemporaryTable(name, columns, indices) allows creation of modeled tables to store data temporarily.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

The data from the selected datasource is filled in the table so that it can be referenced by other datasources. This enhancement in Framework helps in the following way:

- Multiple DB queries can use the same temporary data.
- A complex SQL statement that is executed,can use the data in more than one sub statement.

When the process completes, the data can be cleared from the table so that the table can be reused. Temporary tables are created based on the defined parameters.

## Parameters

- `name`: is the name of the temporary table that can be used in data sources as regular table.
- `columns`: is an array of JSON objects (each represents one column) that define the column names and domains.
- `indices`: is an array of JSON objects (each represents one index) that define the index name, an array involved in the columns (order represents the order in the index), and an optional flag that marks the index as unique.

## Returns

INSERTINTO and DELETEFROM can be executed on the table using the following methods:

- insertQueryIntoAsync (tableName, selectFromDatasourceName, selectParamsJson
- deleteFromTableAsync:(tableName, whereCond)