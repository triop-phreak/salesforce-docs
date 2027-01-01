---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b5281ac45951c042e8f6751cc6b7d35178a22a25fe6aec0626f1740222d3d2ac
title: CSV File Format for Importing Renewable Energy Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_admin_analytics_whatif_import_renewable_energy_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_admin_analytics_whatif_import_renewable_energy_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 58329b37b9bb06b3e09aa9b0d31fb5fd08db48df1f463c9169f28fcd5e066df8
description: Create a .csv file to use to import business metrics data into the Emission Forecasts and What-If Analysis dashboard.
products:
  - Net Zero
release: "264"
---
# CSV File Format for Importing Renewable Energy Data

Create a .csv file to use to import business metrics data into the Emission Forecasts and What-If Analysis dashboard.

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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d9349e73">CSV Column Header</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d9349e76">Description</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="CSV Column Header" class="slds-cell-wrap" style="vertical-align:top;" headers="d9349e73 ">Year</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d9349e76 ">Indicates the year for which efficiency factor value is provided.</td>

        </tr>
        <tr class="">
          <td data-label="CSV Column Header" class="slds-cell-wrap" style="vertical-align:top;" headers="d9349e73 ">Level</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d9349e76 ">Indicates the category for which the forecasted business metric is&nbsp; provided. It can be
            the name of a company, business region, country, city, or asset. For example, San
            Francisco.</td>

        </tr>
        <tr class="">
          <td data-label="CSV Column Header" class="slds-cell-wrap" style="vertical-align:top;" headers="d9349e73 ">Emissions Activity</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d9349e76 ">
            <p>Indicates the emission activity type for which the efficiency factor is provided.
              Renewable energy applies to two emissions activity types: </p>
            <ul>
              <li>Scope 2 Stationary Assets - Commercial Building </li>
              <li>Scope 2 Stationary Assets - Data Center</li>
            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="CSV Column Header" class="slds-cell-wrap" style="vertical-align:top;" headers="d9349e73 ">Renewable Energy %</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d9349e76 ">Indicates the percentage of energy usage from renewable energy sources.</td>

        </tr>
      </tbody>
    </table>

Here’s a sample CSV for importing renewable energy data.

```
Year,Level,EmissionsActivity,RenewableEnergy_Perc
2022,Hyderabad,Scope 2 Stationary Assets - Commercial Building,20
2023,Hyderabad,Scope 2 Stationary Assets - Commercial Building,30
2024,Hyderabad,Scope 2 Stationary Assets - Commercial Building,40
2022,San Francisco,Scope 2 Stationary Assets - Commercial Building,50
2023,San Francisco,Scope 2 Stationary Assets - Commercial Building,70
2024,San Francisco,Scope 2 Stationary Assets - Commercial Building,20
2022,Others,Scope 2 Stationary Assets - Commercial Building,30
2023,Others,Scope 2 Stationary Assets - Commercial Building,40
2024,Others,Scope 2 Stationary Assets - Commercial Building,50
```