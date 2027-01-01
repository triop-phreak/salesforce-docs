---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: be0c6aa69284590cc55199fb47d957c4e7c8d843bceffa3b3e8f200b911ec971
title: Parameters
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_parameters_datasource_contract.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_parameters_datasource_contract.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f67dbd115f898543b22d596b9200aeefd9258ef6f849aeb3302277826cb4f612
description: Parameters are modeled and can be used in the JOIN and QUERY conditions to filter the result set.
products:
  - Consumer Goods
release: "264"
---
# Parameters

Parameters are modeled and can be used in the JOIN and QUERY conditions to filter the result set.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited Editions</td></tr></tbody></table>

A parameter replaces the corresponding query condition macro during run time. The name attribute in the parameter replaces the corresponding macro in the query condition. For example, the name of a pKey attribute.

```
<Parameters>
  <Parameter name="callPKey"/>
  <Parameter name="customerPKey" type="TEXT"/>
</Parameters>
```

   
| Attribute | Description | Type | Required |
| --- | --- | --- | --- |
| `name` | Name of the attribute. | literal | Yes |
| `baseType` | Specifies date, time, or DateTime. | literal | No |
| `type` | SQLite type (NULL, INTEGER, REAL, TEXT, LIST). LIST is used for parameters used in "IN" conditions. All items of the list, array or comma separated list in a string, must be the same type (string or numeric). | literal | No |
| `treatAs` | Set to sqlSnippet to include the parameter directly into the statement. | literal | No |