---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 75078e74c6908766353ac3f34b15a94eaaae665f233b603e9d45ce270da8c1fd
title: Select a SharePoint Site and Drive Using Guided Setup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_select_a_sharepoint_site_and_drive.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_select_a_sharepoint_site_and_drive.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7e980ee292f85c7bef1819eca1e0cc67cf7bb70a0561c24535b64fed7ca15fa5
description: Select a SharePoint site and drive to securely store and manage contract documents in Salesforce. This step ensures seamless integration with Microsoft SharePoint, enabling document storage, sharing and version control.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Select a SharePoint Site and Drive Using Guided Setup

Select a SharePoint site and drive to securely store and manage contract documents in Salesforce. This step ensures seamless integration with Microsoft SharePoint, enabling document storage, sharing and version control.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Performance</strong> editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d53021e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d53021e69 ">To access the Microsoft 365 and Azure Integration Guided Setup</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d53021e69 ">CLM Admin User</td>

          </tr>
        </tbody>
      </table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_tip.png)

Tip The Microsoft Graph API returns only the SharePoint sites you’ve followed. To use an existing site, make sure you’re following it in SharePoint so it appears in the site list. Wait a few minutes for Microsoft to sync, and then refresh the site list.

1. In the guided setup, click **SharePoint Site and Drive** to expand the step.
    
    ![Selecting a SharePoint Site and Drive](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/ms365_guided_setup/sf_contracts_select_sharepoint_site_and_drive.png)
2. Select the SharePoint site that you created when configuring the Microsoft Azure app.
3. Select the drive connected to the SharePoint site.
4. Click **Confirm**.