---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d239f953fdd87a36ac780b09c793bf1f50bec74c1f07eae463f094e897f386b0
title: Compare Boundaries in One Alignment with Another
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/territory_planning_design_alignment_overlays.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.territory_planning_design_alignment_overlays.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3e97778554565f49260a2da710d0a4030e2835166299ee357e467439aeb81895
description: Identify differences in boundary lines between the alignment you’re working on and another that you overlay in Territory Planning. Alignment overlays help you plan territories that complement sales and service efforts among multiple divisions in your company.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Compare Boundaries in One Alignment with Another

Identify differences in boundary lines between the alignment you’re working on and another that you overlay in Territory Planning. Alignment overlays help you plan territories that complement sales and service efforts among multiple divisions in your company.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=sales.territory_planning_api_access.htm&amp;type=5&amp;language=en_US" target="_blank">Web Services API enabled</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d15224e77">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15224e77 ">To modify alignments:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15224e77 ">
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
2. From the Layers tab, click **Add Overlay**, then select **Alignment**. Click **Next**.
    
    ![Alignment option from the Layers tab](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/salesforce_maps_territory_planning_alignment_overlay_define_1.png)
3. Select the alignment, its areas, and the hierarchy level that you want to overlay on the map.
    
    ![Alignment overlay defined to show territory differences between alignments](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/salesforce_maps_territory_planning_alignment_overlay_define_2.png)
4. Click **Add**.
    
    ![Alignment overlay that appears on the map](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/salesforce_maps_territory_planning_alignment_overlay.png)
    
    The alignment overlay appears on the map. Settings let you adjust opacity, as well as delete, edit, and hide the overlay.