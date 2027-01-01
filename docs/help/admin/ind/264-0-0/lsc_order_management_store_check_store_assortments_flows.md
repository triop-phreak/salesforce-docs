---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2fed1a9a64bc3111d30e27aa5ca462c650a14975eec28eb6ccebe98f15bd9a57
title: Create Store Assortments by Scheduling Segmentation Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_order_management_store_check_store_assortments_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_store_check_store_assortments_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5fedfaa96c062f633f507f151c6bfaead8be9aba5af53f48a1ab971b9f61d0ed
description: Minimize the manual effort of creating store assortment records by scheduling the process using built-in flows.
products:
  - Life Sciences
release: "264"
---
# Create Store Assortments by Scheduling Segmentation Flow

Minimize the manual effort of creating store assortment records by scheduling the process using built-in flows.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d110109e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d110109e66 ">To schedule a segmentation flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d110109e66 ">Life Sciences Commercial Admin</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d110109e66 ">To open, edit, create, activate, or deactivate a flow using all
              flow types, elements, and features available in Flow Builder,
              including Einstein for Flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d110109e66 ">Manage Flows</td>

          </tr>
        </tbody>
      </table>

1. Clone the **Scheduled Store Check Segmentation Batch Trigger** flow template, and activate the flow.
    
    As the input parameter, set the account record type variable value as the account record type that your org uses for store check.
2. From the App Launcher, select **Admin Console**.
3. Select **Store Check**.
4. Click **General Settings**, and then in Flow for Invoking Segmentation Job, select the flow you created.
5. Click **Segmentation Jobs**, and then click **Schedule**.
    
    The Flow Builder page for the new flow opens.
6. Select the time you want the flow to run.
7. Save and activate the flow.