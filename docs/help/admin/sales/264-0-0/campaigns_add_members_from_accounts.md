---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3b79efbf7d37463095762a20e0318b6f131dd08bc9b946627365e36b9f509534
title: Add Campaign Members from an Account Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/campaigns_add_members_from_accounts.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.campaigns_add_members_from_accounts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 75f0fcbcb21065f960057095177372eff27a4f1348953648b0c097a1d0958dd7
description: Select campaign members from the Contacts related list on your accounts.
products:
  - Sales Cloud
release: "264"
---
# Add Campaign Members from an Account Page

Select campaign members from the Contacts related list on your accounts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d42770e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d42770e75 ">To add or clone a campaign member:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d42770e75 ">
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
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d42770e75 ">To edit individual campaign members:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d42770e75 ">
              <p>Read on campaigns</p>
              <p>AND</p>
              <p>Read or Edit on leads or
                contacts</p>
              <p>AND</p>
              <p style="margin-bottom:0;"><strong class="uicontrol">Marketing User</strong> selected in User
                Detail</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From an account detail page, go to the Contacts related list.
2. Add one or more contacts as campaign members.
    - To add a single campaign member, select **Add to Campaign** from the Actions menu next to the contact.
    - To add more than one member, click **View All**, then select campaign members and click **Add to Campaign**. The maximum number of contacts viewable per page is 200.
3. Specify the campaign.
4. Specify the campaign member status.
5. Choose whether to apply the member status to selected leads or contacts who are already members of the campaign.
6. Submit your changes.