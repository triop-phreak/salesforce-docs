---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a986febaf5077646a13e83403aa9587016a3b4d50a66f8fcba6dfda9ad3e36c3
title: Structure Territories Without a Map
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/territory_planning_design_nongeographic.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.territory_planning_design_nongeographic.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 58b9b5891e9d7a2aaa74d99fabc57cfecdc0e7ebfc4571cb20714de620a65552
description: Carve territories faster in a table format instead of on a map with geographic data. Later, and if your teams rely on geographic boundaries, add the boundaries and continue carving on a map in Territory Planning.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Structure Territories Without a Map

Carve territories faster in a table format instead of on a map with geographic data. Later, and if your teams rely on geographic boundaries, add the boundaries and continue carving on a map in Territory Planning.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=sales.territory_planning_api_access.htm&amp;type=5&amp;language=en_US" target="_blank">Web Services API enabled</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d54274e77">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d54274e77 ">To create datasets and alignments:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d54274e77 ">
              <p>Sales Planning Ops Analyst permission set</p>
              <p>AND</p>
              <p>Query for Datapipelines User for Sales Planning permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">SF Maps Territory Planning for Sales Planning permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Create a dataset that includes live data sources, which don’t require addresses and latitude and longitude coordinates.
2. Create an alignment, and add your hierarchy structure.
3. Optimize territories based on your preferences for balance, continuity, and compactness.
    
    ![Accounts assigned to nongraphic territories](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/territory_planning_nongeographic.png)

Territory Planning structures territories in a table format.