---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 719769f9029fd24d1e29620b4f5c7236218fb3c1a4940637c74b7dec695c4e60
title: Prepare Your Salesforce Org for Complaint Alerts on Slack
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_complaint_mgmt_prepare_org.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_complaint_mgmt_prepare_org.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8988fe09e81005e53e8be477467a28ac94676fcbd3b832c74384163f36122eeb
description: Set up Complaint Management, assign the required permission sets, and install Salesforce for Slack to set up and configure Slack for complaint alerts.
products:
  - Financial Services
release: "264"
---
# Prepare Your Salesforce Org for Complaint Alerts on Slack

Set up Complaint Management, assign the required permission sets, and install Salesforce for Slack to set up and configure Slack for complaint alerts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Professional, Enterprise, and Unlimited Editions where Financial Services Cloud is enabled and Omnistudio Managed Package Runtime setting is turned off.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d139621e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d139621e60 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d139621e60 ">
              <p>Assign Permission Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d139621e60 ">To create or change custom fields:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d139621e60 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d139621e60 ">To set field-level security:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d139621e60 ">
              <p>Manage Profiles and Permission Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

1. [Set up Complaint Management](https://help.salesforce.com/s/articleView?id=ind.fsc_streamline_the_client_complaint_intake_process_using_complaint_management.htm&language=en_US). Make sure that you’ve configured the Public Complaint object, and have assigned Complaint Management permissions to users.
2. [Assign the Connect Salesforce with Slack permission set](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&language=en_US) to users.
3. Enable Salesforce for Slack Integrations, and [install the Salesforce for Slack app](https://help.salesforce.com/s/articleView?id=slack.slack_apps_enable.htm&language=en_US).
    
    To configure complaint alerts, make sure that you install the Salesforce for Slack app. You can skip installing other apps that are listed on the Slack Apps Setup page, such as Sales Cloud or Service Cloud for Slack.
4. To verify that the Salesforce for Slack app is installed successfully:
    1. From Setup, in the Quick Find box, find, and select **Installed Packages**.
    2. Verify that the slack-platform-connector app is listed on this page.