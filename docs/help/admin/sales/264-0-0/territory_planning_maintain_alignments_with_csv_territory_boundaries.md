---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 346a005cd3fc98e03633a91c370d26695084eb9eb60e3947ceb9cec7e65e45d9
title: Add Boundary Attributes to Alignments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/territory_planning_maintain_alignments_with_csv_territory_boundaries.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.territory_planning_maintain_alignments_with_csv_territory_boundaries.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b8304a47a3dbb374e56d8d5f1a65917b935a84161c196a2302b59f3e24879d01
description: Alter an alignment’s territory boundary when you import a .csv file into Territory Planning. Update boundary assignments and even the units within them. For example, update or create ZIP code assignments to include a new area when you expand a territory.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Add Boundary Attributes to Alignments

Alter an alignment’s territory boundary when you import a .csv file into Territory Planning. Update boundary assignments and even the units within them. For example, update or create ZIP code assignments to include a new area when you expand a territory.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=sales.territory_planning_api_access.htm&amp;type=5&amp;language=en_US" target="_blank">Web Services API enabled</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d9062e77">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9062e77 ">To add attributes to alignments:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9062e77 ">
              <p>Sales Planning Ops Analyst permission set</p>
              <p>AND</p>
              <p>Query for Datapipelines User for Sales Planning permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">SF Maps Territory Planning for Sales Planning permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Prepare the attributes in your .csv file.
    
    ![Boundary zip code and assignment columns in a .csv file](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/territory_planning_maintain_alignments_with_csv_boundary_2.png)
    
    - Include an ID field, such as Zip Code.
    - If an area name in the .csv file includes a comma, enclose the comma in double quotes.
2. From an open alignment, click **Settings** | **Attributes**. Then at the boundary level, click **Import from CSV**.
    
    ![Import from .csv file at the alignment boundary level](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/territory_planning_maintain_alignments_with_csv_boundary_1.png)
3. Upload the .csv file.
    
    ![Upload a .csv file](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/territory_planning_maintain_alignments_with_csv_3.png)
4. Select columns in the .csv file that you want to import.
    
    ![Import attributes from a .csv file](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/territory_planning_maintain_alignments_with_csv_boundary_3.png)
    
    1. Select the column that represents the unique ID for each record.
    2. Select the other columns that you want to import, and click **Match Fields**.
    3. Select the data type for new attributes, and click **Import**.

Territory Planning applies the updates to the alignment. New attributes appear with `from CSV` appended to their names.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/images/icon_tip.png)

Tip If any records fail to import, download the log file from the data import summary, fix the errors, and import the .csv file again. If all records import, no data import summary appears.