---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 12c9c7ddb864508da3d6ac1065b6f7e4cde1ccad4979516b46c0d488aaa1d7d1
title: Supported SOQL Queries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/se_concept_supported_queries.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.se_concept_supported_queries.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e927a09fa9c401715ca569388d5e23a41871abffbf5536951e4645f7f533a74e
description: Review which SOQL query combinations are supported when using named queries for data distribution.
products:
  - Consumer Goods
release: "264"
---
# Supported SOQL Queries

Review which SOQL query combinations are supported when using named queries for data distribution.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience </p>
            <p style="margin-bottom:0;">Available in: <strong>Agentforce 1</strong>, <strong>Einstein 1</strong>, <strong>Enterprise</strong>, and
              <strong>Unlimited</strong> editions with Consumer Goods
              Cloud Retail Execution and Agentforce for Consumer Goods Cloud add-on
              licenses.
            </p>
          </td>

        </tr>
      </tbody>
    </table>

Support Status of SOQL Query Combinations of a Named Query   
| SOQL Query | Examples | Support Status |
| --- | --- | --- |
| Combination of single named query and additional filter conditions | `SELECT Id From Account WHERE Id IN :: RelevantAccountsForUser:: AND NAME = 'Kroger CO'` | Supported |
| Combination of multiple named queries with OR condition | `SELECT Id From Account WHERE Id IN ::AccountsForUsersTours:: OR Id IN ::ManagedAccountForUser::` | Supported |
| Combination of multiple named queries with AND condition | `SELECT Id From Account WHERE Id IN ::AccountsForUsersTours:: AND Id IN ::ManagedAccountForUser::` | Supported |
| Combination of multiple named queries and additional filter conditions | `SELECT Id From Account WHERE Id IN ::AccountsForUsersTours:: OR Id IN ::ManagedAccountForUser:: AND NAME = 'Kroger CO'` | Not supported |
| Combination of multiple named queries with OR and AND conditions | `SELECT Id From Account WHERE Id IN ::AccountsForUsersTours:: OR Id IN ::ManagedAccountForUser:: AND Id IN ::RelevantAccountsForUser::` | Not supported |

Generally, only the ID column of a named query is selected for distribution scenarios. But for special distribution scenarios such as complex pricing, you can request for multiple columns by using commas in the SOQL select statement. Values of multiple columns from multiple tables are then returned in a single result set. You can use one named query within the result of a second named query.