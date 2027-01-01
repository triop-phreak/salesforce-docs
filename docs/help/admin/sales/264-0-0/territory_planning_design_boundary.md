---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ed4bf436f5cb2ea689194f1a203431af006f4486d7ca185f5a49efb3fd80c560
title: Overlay Geographical Boundaries on the Map
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/territory_planning_design_boundary.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.territory_planning_design_boundary.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7c217659cca8f9c15587cb7d902bbaed9c05dade67169318de4164766b313032
description: Slice territories into the boundaries of your choice in Territory Planning. For example, add boundaries that help you work within specific counties, census tracts, or postal codes.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Overlay Geographical Boundaries on the Map

Slice territories into the boundaries of your choice in Territory Planning. For example, add boundaries that help you work within specific counties, census tracts, or postal codes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=sales.territory_planning_api_access.htm&amp;type=5&amp;language=en_US" target="_blank">Web Services API enabled</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d82832e77">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d82832e77 ">To modify alignments:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d82832e77 ">
              <p>Sales Planning Ops Analyst permission set</p>
              <p>AND</p>
              <p>Query for Datapipelines User for Sales Planning permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">SF Maps Territory Planning for Sales Planning permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Open an alignment and set the focus.
2. From the Layers tab, click **Add Overlay**, then select **Boundary**. Click **Next**.
    
    ![Boundary option from the Layers tab](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/salesforce_maps_territory_planning_boundary_overlay_define_1.png)
3. Select the country that corresponds with the focus area, then select a type of boundary that you want to overlay on the map. For example, define your overlay to show county lines.
    
    ![Boundary overlay defined to show county lines on a United States map](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/salesforce_maps_territory_planning_boundary_overlay_define_2.png)
4. Select a border color, then click **Add**.
    
    ![Boundaries that appear on the map](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/salesforce_maps_territory_planning_boundary_overlay.png)
    
    The boundary overlay appears on the map. Settings let you adjust opacity, as well as delete, edit, and hide the overlay.