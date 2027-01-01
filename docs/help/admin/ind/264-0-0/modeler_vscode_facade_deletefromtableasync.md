---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d896def900cbc36ccb716450ea5c4ee5cc91b547f8b092388f1de3b147ebcd09
title: "ideleteFromTableAsync: function (tableName, whereCond)"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_facade_deletefromtableasync.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_deletefromtableasync.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 95e53f65f960b990700dbe1aafac929551a940e899b0c40943a18828d8c79261
description: This function deletes the data from the specified table based on the defined conditions.
products:
  - Consumer Goods
release: "264"
---
# ideleteFromTableAsync: function (tableName, whereCond)

This function deletes the data from the specified table based on the defined conditions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

- `tableName`: is the name of the table from where the data is to be deleted.
- `whereCond`: is the JSONcondition of type{{column: columnName, value: columnVale, op: operator, domain: columnDomain}, ...\] Operator is optional, if the operator isn’t defined, then EQ operator is considered. Domain is also optional, if it isn’t defined, then 'value' is considered as the domain.

## Returns

- None