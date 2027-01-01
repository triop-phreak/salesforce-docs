---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: adb8b5f27e9ea85d8fe5a47768f44768862605b8a6b4be156033e116a53056e3
title: Activate Salesforce Connection in Slack
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_complaint_mgmt_activate_connection_in_Slack.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_complaint_mgmt_activate_connection_in_Slack.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 35cd6c3f2698ceb6216384ae127c6c42a8d26fd0fba50c8b556d370b19547f47
description: After your Salesforce admin has approved the connection request from Slack, finalize and activate the connection within your Slack workspace to complete the Slack to Salesforce integration process.
products:
  - Financial Services
release: "264"
---
# Activate Salesforce Connection in Slack

After your Salesforce admin has approved the connection request from Slack, finalize and activate the connection within your Slack workspace to complete the Slack to Salesforce integration process.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Professional, Enterprise, and Unlimited Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d260754e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d260754e62 ">To connect Salesforce for Slack to a Salesforce org:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d260754e62 ">Connect Salesforce with Slack</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d260754e62 ">To manage org connections:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d260754e62 ">Manage Slack App Organization Connections for Slack Apps permission</td>

          </tr>
        </tbody>
      </table>

1. Click the Slack workspace, and from the dropdown list, click **Tools & settings**, and select **Manage Salesforce Organizations**.
2. Locate the Salesforce org connection that is pending approval.
3. To review its details, select the connection.
4. Click **Activate**.
5. To add Slack users to Salesforce:
    
    1. Click the **Users** tab.
    2. Click **Add Individually**.
    3. Search for your Slack user and select your username. It’s appended with “(you)”.
    4. Click **Grant Access to 1 Person**.
    
    Your Slack user is now listed under the Users tab.