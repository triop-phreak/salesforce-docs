---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fccde41a04df547a09f87e535cdd40833aacc0e742817c94b0bc62c2ac20b455
title: Customize Automatic Task Creation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/voice_customize_automatic_task_creation.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.voice_customize_automatic_task_creation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: da2be3db7cd1c165b724ee8a62d2990f2023b16d18384efd807cfabbc5a74429
description: Prevent the Sales Engagement automatic task creation feature from generating tasks from Voice calls.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Customize Automatic Task Creation

Prevent the Sales Engagement automatic task creation feature from generating tasks from Voice calls.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d164445e73">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d164445e73 ">To view the Amazon Contact Centers page: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d164445e73 ">
              <p>Customize Application AND Manage Call Centers</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Salesforce Voice Delegated Contact
                Center Admin</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d164445e73 ">To create and manage a contact center:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d164445e73 ">
              <p>Salesforce Voice Contact Center Admin</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Salesforce Voice Delegated Contact Center Admin</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d164445e73 ">To view the Partner Telephony Contact Centers page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d164445e73 ">
              <p>Customize Application AND Manage Call Centers</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Salesforce Voice Delegated Contact
                Center Admin</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d164445e73 ">To create and manage a contact center:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d164445e73 ">
              <p>Salesforce Voice Contact Center Admin (Partner Telephony)</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Salesforce Voice Delegated Contact Center
                Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

Sales Engagement must be enabled for this feature to be visible.

By default, if the Sales Engagement automatic task creation feature is enabled, all outgoing calls generate associated tasks. This action allows you to customize which calls generate tasks by limiting auto-creation to calls initiated from Sales Engagements, To Do List, and Work Queue.

1. From Setup, in the Quick Find box, enter Amazon Setup or Partner Telephony Setup, depending on your telephony model.
2. Turn on **Limit Automatic Task Creation**.