---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6b39522e3a4d44b24325419650bc32df7971cdfea238f767dcd5cabd3d72a8eb
title: Embed Customer Signals Intelligence Analytics Dashboards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/concept_cxi_analytics_dashboards_embed.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.concept_cxi_analytics_dashboards_embed.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d16ce614576a0dffa0a20d3fe73953dcac2646fa5484159f09bde5dfed4813e7
description: Customer Signals Intelligence Analytics includes dashboards you can embed and access in Lightning Experience pages.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Embed Customer Signals Intelligence Analytics Dashboards

Customer Signals Intelligence Analytics includes dashboards you can embed and access in Lightning Experience pages.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1974e41">Dashboard</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1974e44">Page to Embed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1974e47">Filter String</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Dashboard" class="slds-cell-wrap" style="vertical-align:top;" headers="d1974e41 ">Customer Sentiment Overview</td>

          <td data-label="Page to Embed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1974e44 ">Contact, Account, or Lead pages</td>

          <td data-label="Filter String" class="slds-cell-wrap" style="vertical-align:top;" headers="d1974e47 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x" id="concept_cxi_analytics_dashboards_embed__codeblock_osm_4jj_hdc"><a name="concept_cxi_analytics_dashboards_embed__codeblock_osm_4jj_hdc"><!-- --></a><code>{"cdpObjects":{"CXI_EAT_DF_Sentiment__dlm":[{"fields":["CustomerId__c"],"filter":
{"operator":"in","values":["$Id"]},"locked":null,"hidden":null}],"CXI_EAT_Contact_Reason__dlm":
[{"fields":["CustomerId__c"],"filter":{"operator":"in","values":["$Id"]},"locked":null,"hidden":null}]}}</code></pre>
          </td>

        </tr>
        <tr class="">
          <td data-label="Dashboard" class="slds-cell-wrap" style="vertical-align:top;" headers="d1974e41 ">Customer Insights</td>

          <td data-label="Page to Embed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1974e44 ">Contact, Account, or Lead pages in the Service Console</td>

          <td data-label="Filter String" class="slds-cell-wrap" style="vertical-align:top;" headers="d1974e47 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x" id="concept_cxi_analytics_dashboards_embed__codeblock_bhz_t4h_hdc"><a name="concept_cxi_analytics_dashboards_embed__codeblock_bhz_t4h_hdc"><!-- --></a><code>{"cdpObjects":{"CXI_EAT_DF_Sentiment__dlm":[{"fields":["CustomerId__c"],"filter"
:{"operator":"in","values":["$Id"]},"locked":null,"hidden":null}],"CXI_EAT_Contact_Reason__dlm":
[{"fields":["CustomerId__c"],"filter":{"operator":"in","values":["$Id"]},"locked":null,"hidden":null}]}}</code></pre>
          </td>

        </tr>
      </tbody>
    </table>

For general instructions, see [Embed Dashboards in Lightning Pages](https://help.salesforce.com/s/articleView?id=analytics.bi_embed_lightning.htm&language=en_US&type=5).