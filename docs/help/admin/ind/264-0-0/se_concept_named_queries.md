---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8a704c6cd068790d991147eef17518cbe5b8dedce67739762474e78a555dd154
title: Named Queries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/se_concept_named_queries.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.se_concept_named_queries.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a245b4dcebe39c44aad6569956d4f384a118a2d67747dac4a49f4f8f24638391
description: Named queries are SOQL statements that return a list of IDs to restrict the data synced to a mobile device.
products:
  - Consumer Goods
release: "264"
---
# Named Queries

Named queries are SOQL statements that return a list of IDs to restrict the data synced to a mobile device.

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

Named queries are valid SOQL statements that return a list of IDs. Named queries are used to restrict the data that is sent to a mobile device. Named queries can be used within the Where clause of a tracked object to override the limit of SOQL that restricts the execution of nested subqueries. You can create a nested named query, a named query within a named query, by writing a named query with the SOQL statement of another named query.