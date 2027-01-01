---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 141c96fe0aa2d4db1c3b468c56e2e67979bce4961746b18a2ce1268418212b8b
title: Manage Members with the Campaign Members Related List
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/campaigns_members.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.campaigns_members.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6c71283d3bc5df3feeafd422d526d45fcd33fecf8df25ef9204dd7411280a5d5
description: Manage campaign members directly from a campaign detail page.
products:
  - Sales Cloud
release: "264"
---
# Manage Members with the Campaign Members Related List

Manage campaign members directly from a campaign detail page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d65994e73">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d65994e73 ">To add or clone a campaign member:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65994e73 ">
            <p>Read on campaigns</p>
            <p>AND</p>
            <p>Edit on leads and
              contacts</p>
            <p>AND</p>
            <p style="margin-bottom:0;"><strong class="uicontrol">Marketing User</strong> selected in User
              Detail</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d65994e73 ">To view and edit the campaign members related list:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65994e73 ">
            <p>Read on campaigns</p>
            <p>AND</p>
            <p>Read on leads or
              contacts</p>
            <p>AND</p>
            <p style="margin-bottom:0;"><strong class="uicontrol">Marketing User</strong> selected in User
              Detail</p>
          </td>

        </tr>
      </tbody>
    </table>

Use the Campaign Members related list to:

- Add individual members by searching
- Add multiple members from an import file
- Edit members
- Update or remove existing members
- Update member statuses from an import file
- Send Sales List Emails to selected or filtered campaign members

In Lightning Experience, the Campaign Members related list includes a chart showing the number of campaign members with each campaign member status. The chart doesn’t appear for campaigns with more than 10,000 members when sharing for campaign members is set to Controlled by Lead or Contact, and sharing for leads and contacts is set to private.