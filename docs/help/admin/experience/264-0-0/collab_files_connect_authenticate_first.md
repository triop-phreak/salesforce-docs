---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 47e83a452341b9400e26e8eb1873a0b88fba0f464efb9abf8641eb4bf1c20121
title: Set Up Authentication to an External Data Source
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/collab_files_connect_authenticate_first.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.collab_files_connect_authenticate_first.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 57e79d7fb8d4d9e80706997b2515198a4179907e3dfb3b44665122f2e312dd57
description: When you connect to a Files Connect external data system for the first time, you can set up your authentication in just a few clicks.
products:
  - Experiences
release: "264"
---
# Set Up Authentication to an External Data Source

When you connect to a Files Connect external data system for the first time, you can set up your authentication in just a few clicks.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Files Connect for cloud-based external data sources is available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d42226e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d42226e73 ">To access cloud-based data sources like SharePoint Online:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d42226e73 ">Files Connect Cloud</td>

          </tr>
        </tbody>
      </table>

If you haven’t set up your authentication to an external data system in My Settings, you’re prompted to authenticate the first time you try to access an external system in Salesforce. Click the link or button to complete most of the authentication automatically.

- If you are connecting to Box, Google Drive, SharePoint Online, or OneDrive for Business: Select **OAuth 2.0** as the authentication protocol.
- When you see a message requesting permission for Salesforce to access information from your external system, click **Allow**.
- After the authentication process has finished, you are redirected to Salesforce.