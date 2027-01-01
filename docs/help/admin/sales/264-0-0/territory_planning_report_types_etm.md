---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b9049d06a3db8d7f3883f637a32a670c48440e7aaf5639f4b3964833b020ff32
title: Create Custom Report Types That Integrate with Sales Territories
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/territory_planning_report_types_etm.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.territory_planning_report_types_etm.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 74c5d17ef0f7d71a85ea6d5c1f2373099b63c1c91a3f3afb4644fcdf4d685efd
description: Gather account and territory data in custom report types for integrating Territory Planning with Sales Territories. With that data, you create datasets from Salesforce reports that you run using your custom report types. Sales and service operations can then optimize territories and publish updated models to Sales Territories.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Create Custom Report Types That Integrate with Sales Territories

Gather account and territory data in custom report types for integrating Territory Planning with Sales Territories. With that data, you create datasets from Salesforce reports that you run using your custom report types. Sales and service operations can then optimize territories and publish updated models to Sales Territories.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=sales.territory_planning_api_access.htm&amp;type=5&amp;language=en_US" target="_blank">Web Services API enabled</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d23241e77">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23241e77 ">To create custom report types:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23241e77 ">Create and Customize Reports AND Manage Custom Report
              Types</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Report Types, and then select **Report Types**.
2. Click **New Custom Report Type**.
    
    ![Report type for Sales Territories](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/salesforce_maps_territory_planning_report_etm_1.png)
3. Select **Accounts** as the primary object for your custom report type.
4. Enter a report type label, a unique report type name, and a description. Then select where to store your report type.
5. Select **Deployed**, and then click **Next**.
    
    ![Report type definition for Sales Territories](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/salesforce_maps_territory_planning_report_etm_2.png)
6. To relate accounts to territories and users, select **Territories** as a child object.
    - If your accounts are already assigned to territories, select **Each “A” record must have at least one related “B” record**.
    - If your accounts aren’t assigned to territories, select **“A” records may or may not have related “B” records**.
7. If you want, select **Users** as a child object.
8. If you want to include accounts that are assigned to territories without users, select **“B” records may or may not have related “C” records**.
9. Save your changes.