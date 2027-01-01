---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7b446a40d45a1e634fc57d1e45f2174bf3dfa4534132198a931ce009d12f2264
title: CSV File Format for Importing Initiative Savings Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_admin_analytics_whatif_import_initiative_savings_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_admin_analytics_whatif_import_initiative_savings_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cc64a5d77355ef0121fb02d3663978be2565e31cb7bbbbf74b25dfd78edc5cdd
description: Create a .csv file to use to import initiative savings data into the Emission Forecasts and What-If Analysis dashboard.
products:
  - Net Zero
release: "264"
---
# CSV File Format for Importing Initiative Savings Data

Create a .csv file to use to import initiative savings data into the Emission Forecasts and What-If Analysis dashboard.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions where <span>Net Zero Cloud</span> is enabled</td></tr></tbody></table>

Create a CSV file with the following column headers, in this order, and using the exact names provided.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_admin-264-0-0-production-enus/1726c75b-77a9-4106-8aee-36caf5d19b05/images/icon_note.png)

Note Column headers are case-sensitive, and column values vary based on the organization

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16291e73">CSV Column Header</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16291e76">Description</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="CSV Column Header" class="slds-cell-wrap" style="vertical-align:top;" headers="d16291e73 ">Year</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16291e76 ">Indicates the year for which the initiative savings value is provided.</td>

        </tr>
        <tr class="">
          <td data-label="CSV Column Header" class="slds-cell-wrap" style="vertical-align:top;" headers="d16291e73 ">Level</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16291e76 ">Indicates the category for which the forecasted business metric is&nbsp; provided. It can be
            the name of a company, business region, country, city, or asset. For example, San
            Francisco.</td>

        </tr>
        <tr class="">
          <td data-label="CSV Column Header" class="slds-cell-wrap" style="vertical-align:top;" headers="d16291e73 ">Emissions Activity</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16291e76 ">
            <p>Indicates the emission activity type for which the efficiency factor is provided.
              Renewable energy applies to two emissions activity types: </p>
            <ul>
              <li>Scope 2 Stationary Assets - Commercial Building </li>
              <li>Scope 2 Stationary Assets - Data Center</li>
            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="CSV Column Header" class="slds-cell-wrap" style="vertical-align:top;" headers="d16291e73 ">Savings From Initiative (tCO2e)</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16291e76 ">Indicates the amount of savings achieved in metric tons of carbon dioxide equivalent
            (tCO2e) from the company’s sustainability&nbsp;initiatives.</td>

        </tr>
        <tr class="">
          <td data-label="CSV Column Header" class="slds-cell-wrap" style="vertical-align:top;" headers="d16291e73 ">Cost</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16291e76 ">Indicates the associated cost.</td>

        </tr>
      </tbody>
    </table>

Here’s a sample CSV for importing initiative savings data.

```
Year,Level,EmissionsActivity,SavingsFromInitiative_tCO2e,Cost
2022,Hyderabad,Scope 2 Stationary Assets - Data Center,0,0
2023,Hyderabad,Scope 2 Stationary Assets - Data Center,50,20000
2024,Hyderabad,Scope 2 Stationary Assets - Data Center,60,22000
2022,San Francisco,Scope 2 Stationary Assets - Data Center,0,0
2023,San Francisco,Scope 2 Stationary Assets - Data Center,600,50000
2024,San Francisco,Scope 2 Stationary Assets - Data Center,800,70000
2022,Others,Scope 2 Stationary Assets - Data Center,0,0
2023,Others,Scope 2 Stationary Assets - Data Center,5000,100000
2024,Others,Scope 2 Stationary Assets - Data Center,6000,130000
```