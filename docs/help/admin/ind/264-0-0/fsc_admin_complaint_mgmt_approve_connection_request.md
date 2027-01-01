---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e8986ad8290edd6c19fe8dbf308be3937cd5c916ad88df2dfcf6e80f86de04b5
title: Approve Salesforce Org Connection Request from Slack
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_complaint_mgmt_approve_connection_request.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_complaint_mgmt_approve_connection_request.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9bafc6537cb7fdf28818afa18a09e99500b62babfabdbf8102e113d23864176f
description: To ensure secure data sharing between Salesforce and Slack platforms, review and authorize requests to link your Salesforce organization with Slack.
products:
  - Financial Services
release: "264"
---
# Approve Salesforce Org Connection Request from Slack

To ensure secure data sharing between Salesforce and Slack platforms, review and authorize requests to link your Salesforce organization with Slack.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Professional, Enterprise, and Unlimited Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d294661e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d294661e62 ">To connect the Salesforce for Slack app to a Salesforce org:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d294661e62 ">Connect Salesforce with Slack</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d294661e62 ">To manage org connections:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d294661e62 ">Manage Slack App Organization Connections for Slack Apps permission</td>

          </tr>
        </tbody>
      </table>

1. Log in to your Salesforce org with the admin credentials.
2. From Setup, in the Quick Find box, find, and select **Manage Slack Connection**.
3. Under User Configuration, locate the pending connection request from your Slack workspace.
4. Select either Email or SAML NameID as the mapping field for user accounts.
5. Agree to the terms and conditions, and click **Approve**.