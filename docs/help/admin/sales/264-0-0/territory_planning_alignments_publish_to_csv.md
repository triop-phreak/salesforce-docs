---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cc2456dd512ffbca42a1615933df3df390865b82a150250ab10f0684a3f0f480
title: Publish Territory Data to Use in Other Systems
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/territory_planning_alignments_publish_to_csv.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.territory_planning_alignments_publish_to_csv.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b027648135ce0d2f1cd46eafd2eaac4cb3f7b3405b8946a404869ce45a04898c
description: Plan your territory models in Territory Planning and import them into proprietary and third-party systems. Choose the territory model data that you publish to CSV files, which can include your territory model or specific areas, boundaries, and units.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Publish Territory Data to Use in Other Systems

Plan your territory models in Territory Planning and import them into proprietary and third-party systems. Choose the territory model data that you publish to CSV files, which can include your territory model or specific areas, boundaries, and units.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=sales.territory_planning_api_access.htm&amp;type=5&amp;language=en_US" target="_blank">Web Services API enabled</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d95724e77">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d95724e77 ">To publish alignments:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d95724e77 ">
              <p>Sales Planning Ops Analyst permission set</p>
              <p>AND</p>
              <p>Query for Datapipelines User for Sales Planning permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">SF Maps Territory Planning for Sales Planning permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the map, click **Publish**.
    
    ![Publish option](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/salesforce_maps_publish_1.png)
2. Select **CSV**, then click **Next**.
    
    ![Publish to csv](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/salesforce_maps_territory_planning_csv_publish.png)
3. Select the scope of what to publish.
    
     
    | For Example, to Publish... | Select... |
    | --- | --- |
    | Your current focus when you change one area and want to publish those changes | **Focus** |
    | The entire alignment when you create hierarchies for the first time or transition to a new planning model | **Alignment** |
4. Select the data source that you want to publish.
    
    ![Publish to csv options](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/salesforce_maps_territory_planning_csv_publish_options.png)
5. To see the fields you’re about to publish, click the highlighted number.
    
    ![Click the highlighted number to see the fields you're going to publish](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/salesforce_maps_territory_planning_csv_publish_fields.png)
6. Click **Publish**.
    
    Territory Planning downloads a CSV file that you can import into other systems.