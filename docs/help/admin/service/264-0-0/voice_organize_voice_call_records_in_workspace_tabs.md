---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: def23d7be69c24278c602c0e0058dfb414888864e7bd9755e75a27af2f769ed1
title: Organize Voice Call Information into Separate Workspace Tabs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/voice_organize_voice_call_records_in_workspace_tabs.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.voice_organize_voice_call_records_in_workspace_tabs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 62de409575128099b53f2b706c80f9d04d634e7c6628dc07ddac66c058eb6ff8
description: To keep call information separate and organized when reps begin calls from the console, open voice call records in unique workspace tabs rather than subtabs of related workspace tabs.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Organize Voice Call Information into Separate Workspace Tabs

To keep call information separate and organized when reps begin calls from the console, open voice call records in unique workspace tabs rather than subtabs of related workspace tabs.

### Required Editions

This article applies to:

- Salesforce Voice with Amazon Connect
- Salesforce Voice with Partner Telephony
- Salesforce Voice with Partner Telephony from Amazon Connect

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the user interfaces, editions, and add-ons that support Voice solutions by Salesforce.">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d116799e73">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d116799e73 ">To view the Amazon Contact Centers page: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d116799e73 ">
              <p>Customize Application AND Manage Call Centers</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Salesforce Voice Delegated Contact
                Center Admin</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d116799e73 ">To create and manage a contact center:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d116799e73 ">
              <p>Salesforce Voice Contact Center Admin</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Salesforce Voice Delegated Contact Center Admin</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d116799e73 ">To view the Partner Telephony Contact Centers page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d116799e73 ">
              <p>Customize Application AND Manage Call Centers</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Salesforce Voice Delegated Contact
                Center Admin</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d116799e73 ">To create and manage a contact center:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d116799e73 ">
              <p>Salesforce Voice Contact Center Admin (Partner Telephony)</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Salesforce Voice Delegated Contact Center
                Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

Sales Engagement must be enabled for this feature to be visible.

1. From Setup, in the Quick Find box, enter Amazon Setup or Partner Telephony Setup, depending on your telephony model.
2. Turn on **Open Voice Calls in a New Tab**.