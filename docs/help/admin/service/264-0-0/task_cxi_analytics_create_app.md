---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6e96c6a24cbdb4cdc363cf350b1b17466bc2c6099dccc776713ac534aca5e003
title: Create a Customer Experience Intelligence Analytics App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/task_cxi_analytics_create_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.task_cxi_analytics_create_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 37a84aafb96d674de2a4a9dae14a622c0bba63b1f0a19f92f83fe4b4e55abdba
description: Set up and configure Customer Experience Intelligence Analytics for your team to access the dashboards.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Create a Customer Experience Intelligence Analytics App

Set up and configure Customer Experience Intelligence Analytics for your team to access the dashboards.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Enterprise</strong>,&nbsp;<strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions where Customer Experience Intelligence is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1418e49">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1418e49 ">To create a Customer Experience Intelligence Analytics app:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1418e49 ">
              <p>Customer Experience Intelligence Admin</p>
              <p>AND</p>
              <p style="margin-bottom:0;">CRM Analytics Plus
                Admin</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1418e49 ">To assign permission sets:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1418e49 ">
              <p style="margin-bottom:0;">Assign Permission Sets</p>
            </td>
          </tr>
        </tbody>
      </table>

1. From **Setup**, enter Customer Experience Intelligence in the Quick Find box, and then select **Customer Experience Intelligence**.
2. On the Customer Experience Intelligence page, click **Set Up Customer Experience Intelligence Analytics**.
3. Assign user permissions. For users who manage the Customer Experience Intelligence Analytics dashboards, assign the CRM Analytics Plus Admin and Customer Experience Intelligence Analytics Admin permission sets. For users who need read-only access to the dashboards, assign the CRM Analytics Users and Customer Experience Intelligence Analytics User permission sets.
4. Enable CRM Analytics.
5. Enable Customer Experience Intelligence Analytics.

The app installation process can take up to 24 hours. The installation status shows on the Customer Experience Intelligence Analytics Setup page. If the app doesn’t have sufficient prerequisites, the installation is skipped with a message explaining steps to meet the prerequisites.