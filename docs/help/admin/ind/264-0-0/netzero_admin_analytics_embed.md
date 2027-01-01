---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2732f93bcdcf79ad6e573ad6ebef7892bd552f5683089028442e8fb57585e545
title: Embed Net Zero Analytics Dashboards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_admin_analytics_embed.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_admin_analytics_embed.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0ca42c0d2d2c22502527b5638a14965f3aa4f9a3045286fe5eef40e67bf3262d
description: The Net Zero Analytics app includes dashboards that you can embed and access in Lightning Experience pages.
products:
  - Net Zero
release: "264"
---
# Embed Net Zero Analytics Dashboards

The Net Zero Analytics app includes dashboards that you can embed and access in Lightning Experience pages.

Follow the [steps for embedding dashboards in Lightning pages](https://help.salesforce.com/s/articleView?id=analytics.bi_embed_lightning.htm&type=5&language=en_US), and enter the required JSON strings when you configure the dashboard filters.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <thead class="slds-text-title_caps ">
        <tr><th class="slds-cell-wrap" scope="col" id="d8958e35">Dashboard</th>
        <th class="slds-cell-wrap" scope="col" id="d8958e38">Filter String</th>
      </tr></thead>
      <tbody><tr class="">
        <td class="slds-cell-wrap" data-label="Dashboard" headers="d8958e35">Carbon Credit Allocation and Emissions</td>
        <td class="slds-cell-wrap" data-label="Filter String" headers="d8958e38">
          <div>
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{"datasets":{"CarbonCreditAllocationItem":[{"fields":
["CrbnCreditAllocId"],"filter":{"operator":"in","values":["$Id"]},"locked":null,"hidden":null}]}}
</code></pre>
          </div>
        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Dashboard" headers="d8958e35">Scope-wise Emissions</td>
        <td class="slds-cell-wrap" data-label="Filter String" headers="d8958e38">
          <div>
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{"datasets":{"CarbonCreditAllocationItem":[{"fields":
["CrbnCreditAllocId"],"filter":{"operator":"in","values":["$Id"]},"locked":null,"hidden":null}]}}</code></pre>
          </div>
        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Dashboard" headers="d8958e35">Program Initiatives</td>
        <td class="slds-cell-wrap" data-label="Filter String" headers="d8958e38">
          <div>
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{"datasets":{"NZC_Indicator_Assignments":[{"fields":
["ProgramId_Derived"],"filter":{"operator":"in","values":["$Id"]},"locked":null,"hidden":null}],
"NZC_Indicator_Assignments_Forecast":[{"fields":["ProgramId_Derived"],"filter":{"operator":"in","values":
["$Id"]},"locked":null,"hidden":null}]}}</code></pre>
          </div>
        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Dashboard" headers="d8958e35">Program Initiative Enrollments</td>
        <td class="slds-cell-wrap" data-label="Filter String" headers="d8958e38">
          <div>
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{"datasets":{"NZC_Indicator_Assignments":[{"fields":
["InitiativeId_Derived"],"filter":{"operator":"in","values":["$Id"]},"locked":null,"hidden":null}],
"NZC_Indicator_Assignments_Forecast":[{"fields":["InitiativeId_Derived"],"filter":{"operator":"in",
"values":["$Id"]},"locked":null,"hidden":null}]}}</code></pre>
          </div>
        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Dashboard" headers="d8958e35">Emissions Forecast</td>
        <td class="slds-cell-wrap" data-label="Filter String" headers="d8958e38">
          <div>
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{"datasets":{"NZCWhatIfForecast":[{"fields":
["EmissionSourceId_Derived"],"filter":{"operator":"in","values":["$Id"]},
"locked":null,"hidden":null}]}}</code></pre>
          </div>
        </td>
      </tr>
    </tbody></table>