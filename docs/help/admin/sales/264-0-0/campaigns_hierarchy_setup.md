---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 23cebbc0cf47a3c36909d5ac997232f443d8988d1cb316746f12efc5e0ebf8a2
title: Allow Users to Create Campaign Hierarchies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/campaigns_hierarchy_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.campaigns_hierarchy_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8942dbd0733650ad6ee51ee54fad87ed074afae089e37365944d6766470570d3
description: Before users can associate campaigns in a hierarchy, an admin must configure campaign page layouts to support it. Set up field-level security, and then add the Parent Campaign field and related list to campaign records.
products:
  - Sales Cloud
release: "264"
---
# Allow Users to Create Campaign Hierarchies

Before users can associate campaigns in a hierarchy, an admin must configure campaign page layouts to support it. Set up field-level security, and then add the Parent Campaign field and related list to campaign records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d38521e75">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d38521e75 ">To create a campaign hierarchy:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d38521e75 ">
              <p>Create on campaigns</p>
              <p>AND</p>
              <p style="margin-bottom:0;"><strong class="uicontrol">Marketing
                  User</strong> selected in User Detail</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d38521e75 ">To set up campaign hierarchies:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d38521e75 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d38521e75 ">To add, edit, or delete hierarchy columns:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d38521e75 ">Modify All Data</td>

          </tr>
        </tbody>
      </table>

1. In Object Manager, find and select **Campaign**.
2. Select **Fields & Relationships**, and then select **Parent Campaign**.
3. Click **Set Field-Level Security**, indicate who has access to the field, and save your work.
4. Select **Page Layouts** and add the Parent Campaign field to a campaign page layout.
5. To allow users to see parent and child campaigns on a campaign record, add the Campaign Hierarchies related list to a campaign page layout.