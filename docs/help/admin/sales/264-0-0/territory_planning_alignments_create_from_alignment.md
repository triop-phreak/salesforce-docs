---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9eb579a23a0da3321030998afe29a1b47f104d5232fc38b84fec05e72f48827c
title: Create Alignments Based on Other Alignments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/territory_planning_alignments_create_from_alignment.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.territory_planning_alignments_create_from_alignment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c4490ccf647765014ae7ef250f008b543aa0754d4c20ce1a94cce989c786da1d
description: Design territory models using other alignments that you created in Territory Planning. Adjust regions, districts, and territories. Then compare alignments so that you gain insight on the variations that give your sales and service teams optimal territory coverage.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Create Alignments Based on Other Alignments

Design territory models using other alignments that you created in Territory Planning. Adjust regions, districts, and territories. Then compare alignments so that you gain insight on the variations that give your sales and service teams optimal territory coverage.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=sales.territory_planning_api_access.htm&amp;type=5&amp;language=en_US" target="_blank">Web Services API enabled</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d48839e77">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d48839e77 ">To create alignments:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d48839e77 ">
              <p>Sales Planning Ops Analyst permission set</p>
              <p>AND</p>
              <p>Query for Datapipelines User for Sales Planning permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">SF Maps Territory Planning for Sales Planning permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Click **Alignments**, click **Create**, and specify options in the Create Alignment window.
    
    ![Browser where you create alignment for a dataset](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/salesforce_maps_territory_planning_alignment_create_1.png)
    
    1. Select a dataset.
    2. Enter a name for the alignment.
    3. Select a default geographic profile.
        
        When you create an alignment, the default geographic profile that you select at the alignment level updates its subsequently created areas. When you edit an alignment, the profile you select doesn’t update the alignment’s areas.
    4. Save your changes.
        
        - If you selected live data, the Create Alignment window closes and the alignment builder opens. To continue, click the Legend tab, and click **Edit territory model** (![Edit territory model button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/edit_territory_model.png)).
        - If you selected copied data, click **Next** and continue working in the Create Alignment window.
2. Click **Import Model**, select **Alignment**, and click **Next**. Specify options in the Import From window.
    
    ![The Import From window, showing options for updating assignments](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/salesforce_maps_territory_planning_alignment_create_other_alignment_live.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/images/icon_note.png)
    
    Note The options in this window are different depending on whether you’re working with live data or copied data. With live data, specify boundaries at the alignment level. With copied data, boundaries are already specified at the dataset level.
    
    1. Select the alignment that you want to base the new alignment on.
    2. (Live data only) To also import boundary assignments from the imported alignment, turn on **Import Assignments** under Boundary Assignment.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/images/icon_note.png)
        
        Note The new alignment adds any unmatched boundary sets from the imported alignment or dataset configuration. This option is turned off if importing boundary assignments causes the new alignment to have more than five total boundary sets.
    3. (Live data only) Select an option for updating unit assignments.
        
        - To leave unit assignments unchanged, select **Preserve assignments**.
        - To update unit assignments based on the imported alignment’s unit assignments, select **Apply assignments based on an imported alignment’s units**.
        - To update unit assignments based on the imported alignment’s boundary assignments, select **Apply assignments based on an imported alignment’s boundaries**. This option is available only when you turn on turn on **Import Assignments** under Boundary Assignment.
    4. (Copied data only) To also import boundary assignments from the imported alignment, turn on **Import boundary assignments**.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/images/icon_note.png)
        
        Note This option is turned off if the imported alignment’s original dataset doesn’t contain the same boundary assignments as the new alignment’s dataset.
    5. Click **Import**.
3. To change area names, hover over each one and rename them so that they reflect current areas. Add or remove areas so that they represent your updated sales structure.
    
    ![Area levels that you rename, add, or remove for your territory model](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/salesforce_maps_territory_planning_alignment_create_other_alignment_2.png)
4. Click **Next**.
    
    - If you selected live data, review the alignment updates and save your changes.
    - If you selected copied data, continue to the final step.
5. (Copied data only) Add area owners, then select an option for unit assignments that corresponds with the assignment field from the dataset. Click **Finish**.
    
    ![Options to add area owners and assignments](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/salesforce_maps_territory_planning_alignment_create_other_alignment_3.png)