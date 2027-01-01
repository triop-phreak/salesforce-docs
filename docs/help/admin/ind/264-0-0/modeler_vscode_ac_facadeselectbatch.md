---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b7cf45fe813325dcebfdf42c08c8db0b9756b8a1043fa19cc5a42d68fefe0597
title: Facade.selectBatchSQLAsync()
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_ac_facadeselectbatch.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_ac_facadeselectbatch.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c8cd086551db01cbb81b6c17f94fb615762849307c041e59a5d673fe919e7032
description: Performs a bulk SQL select request.
products:
  - Consumer Goods
release: "264"
---
# Facade.selectBatchSQLAsync()

Performs a bulk SQL select request.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

requestArray: An array of JSON objects with these details:

- dataSource <dsName>: Name of the data source.
- dataSourceMethod <customMethodName>: Name of the method that generates the SQL statement the user wants to execute.
- jsonParams <sqlParameters>: Optional parameters for the SQL statement.
- uniqueReturnKey <id>

## Returns

{Promise}: A JSON object of the form {<id>: <result>}, where <id> is the uniqueReturnKey.