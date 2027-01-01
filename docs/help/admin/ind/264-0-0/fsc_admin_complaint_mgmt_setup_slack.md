---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 816ebdb460a8e5b814999b299fa38fa2f6dc03ef11c0f919b73edb0403ec209f
title: Request a Salesforce Connection in Slack
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_complaint_mgmt_setup_slack.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_complaint_mgmt_setup_slack.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e80b171a3d1826538cfadac76bb65fe2a3ea3323707e9c2bed571e3e7ba0436a
description: Connect your Salesforce org to Slack. When you request a Salesforce connection in Slack, you can choose how your members’ Slack and Salesforce accounts are connected. You can automatically configure member accounts by using email or SAML NameID fields.
products:
  - Financial Services
release: "264"
---
# Request a Salesforce Connection in Slack

Connect your Salesforce org to Slack. When you request a Salesforce connection in Slack, you can choose how your members’ Slack and Salesforce accounts are connected. You can automatically configure member accounts by using email or SAML NameID fields.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Professional, Enterprise, and Unlimited Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d168294e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d168294e62 ">To connect Salesforce for Slack to a Salesforce org:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d168294e62 ">Connect Salesforce with Slack</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d168294e62 ">To manage org connections:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d168294e62 ">Manage Slack App Organization Connections for Slack Apps permission</td>

          </tr>
        </tbody>
      </table>

- Make sure that your Slack admin has approved and installed the Salesforce for Slack app in your Slack workspace.
- You must be a Slack admin or have the **Manage Org Connections** permission to connect a Salesforce org to Slack.

1. Click the Slack workspace, and from the dropdown list, click **Tools & settings**, and select **Manage Salesforce Organizations**.
2. Click **Connect Salesforce Org** at the top right of the page.
3. Paste the domain URL into the field for Salesforce org to connect. To get the domain URL of the Salesforce org:
    1. Log in to Salesforce org, and go to Setup.
    2. From Setup, in the Quick Find box, find, and select **My Domain**.
    3. Copy the Current My Domain URL value.
4. Deselect the toggle for Map user accounts automatically.
5. Click **Request Connection**.
6. Click **Okay**.