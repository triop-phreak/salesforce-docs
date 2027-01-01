---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aba537aa90716f5e2703e6ddf37b584c313d3940e580fa8440202f77a688723f
title: Named Query Configuration Limits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/se_concept_named_queries_config_limits.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.se_concept_named_queries_config_limits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d5adaff5142939ffbd714a06b72f4d9f07c203f1501e4577a1d4ffc4738344c7
description: Understand the configuration limits of your named queries to configure them correctly.
products:
  - Consumer Goods
release: "264"
---
# Named Query Configuration Limits

Understand the configuration limits of your named queries to configure them correctly.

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

 
| Limitation | Value |
| --- | --- |
| Maximum number of named queries to resolve to determine the complete Where clause of a single tracked object. | 99 |
| The number of named queries within a named query that ensures data integrity and a stable performance. | 7 |
| Maximum number of characters allowed in the SOQL statement field. | 1020 |
| Limit of the result set of named queries to resolve for one tracked object. | 25000 |
| Maximum number of named queries that can be stored in a custom setting. | 1000 |
| Maximum number of characters allowed in the Bindable Name field. You can enter only alphanumeric characters. | 255 |