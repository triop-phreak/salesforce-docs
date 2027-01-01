---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1bca549d4cf621a9111616f8eee444bbffa1100dc8c3b2dfb254516da8ecdf2e
title: Filter Boundary Sets in an Alignment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/territory_planning_alignments_boundary_filter.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.territory_planning_alignments_boundary_filter.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9a182892e10360509c5ac3206ccd88e80ff4601b16d5efecc67ab698c70c11e3
description: Optimize your territory planning workspace by removing specific boundaries that you don’t plan to use in a territory.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Filter Boundary Sets in an Alignment

Optimize your territory planning workspace by removing specific boundaries that you don’t plan to use in a territory.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=sales.territory_planning_api_access.htm&amp;type=5&amp;language=en_US" target="_blank">Web Services API enabled</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d87486e77">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d87486e77 ">To modify alignment options:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d87486e77 ">
              <p>Sales Planning Ops Analyst permission set</p>
              <p>AND</p>
              <p>Query for Datapipelines User for Sales Planning permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">SF Maps Territory Planning for Sales Planning permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

For example, maybe a boundary set for the United States uses the three-digit postal code, but you only want to work with a specific state in this territory plan. You can remove all states except the state that you want to work with.

## Manage Boundary Filters for Live Data

For alignments created with live data, manage boundary set filters on the alignment.

1. Click **Alignments** and open an alignment.
2. In the alignment builder, click **Settings** (![Gear icon to access Settings](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/resources-global/_corporate/images/gear.png)).
3. In the Setup window, select **Geographic Fields**, scroll to the Boundaries section, click the three dots button, and select **Edit**.
    
    ![The Setup window for a territory plan, showing the Geographic Fields tab and the option to edit boundaries](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/territory_planning_alignment_boundaries_edit.png)
4. Scroll to the Filter section, remove the boundaries that don’t want to include, and click **Apply**.
    
    ![The Editing Boundaries window for an alignment created with live data, showing the Filter section](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/territory_planning_alignment_boundaries_filter.png)
5. Save your changes.

## Manage Boundary Filters for Copied Data

For alignments created with copied data, manage boundary set filters when you create a dataset.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/images/icon_note.png)

Note The option to apply boundary filters isn’t available when you later edit a dataset that was saved.

1. Click **Datasets** and click **Create**.
2. Select **Plan territories with copied data** and click **Next**.
3. In Boundaries, select countries, fields, and boundary filters, and then click **Apply**.
    
    ![The Create Dataset window for copied data, showing the boundary filter options](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/territory_planning_alignment_boundaries_filter_copied.png)
4. Continue creating the dataset. See [Creating Datasets](https://help.salesforce.com/s/articleView?id=sales.territory_planning_data_sets.htm&release=264.0.0&type=5 "Specify which Salesforce data to include in Territory Planning from reports that you run using your custom report types and SOQL queries that you write.").