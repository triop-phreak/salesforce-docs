---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4138351b8893abdc5104c73263d24be9b63da42df1d28c9b713f9b8cc6010cf9
title: Create Custom Report Types That Include Account Ownership or Address Details
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/territory_planning_report_types_account_address.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.territory_planning_report_types_account_address.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1c2d5232a0ea076a1eea9c859770ee0b7e6ddf377b1825304fff95fd68019011
description: Pull together account ownership and location details in custom report types. You later create datasets in Territory Planning from reports that you run using those custom report types. Sales and service operations can then optimize territory models. Those models are then available to publish to Salesforce Maps as shape layers or export in CSV format for other territory management systems.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Create Custom Report Types That Include Account Ownership or Address Details

Pull together account ownership and location details in custom report types. You later create datasets in Territory Planning from reports that you run using those custom report types. Sales and service operations can then optimize territory models. Those models are then available to publish to Salesforce Maps as shape layers or export in CSV format for other territory management systems.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=sales.territory_planning_api_access.htm&amp;type=5&amp;language=en_US" target="_blank">Web Services API enabled</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d82986e77">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d82986e77 ">To create custom report types:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d82986e77 ">Create and Customize Reports AND Manage Custom Report Types</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Report Types, and then select **Report Types**.
2. Click **New Custom Report Type**.
    
    ![Create a report type using addresses or owner](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/salesforce_maps_territory_planning_report_address_1.png)
3. Select the primary object for your custom report type.
4. Enter a label, name, and select where to store your report type.
5. Select **Deployed**, and then click **Next**.
    
    ![Define a report type using addresses or owner](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/salesforce_maps_territory_planning_report_address_2.png)
6. Save your work.