---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9a6b586d99fddd49ec3cada29e0d047941408eff3ddd5ac02a0044d19d4dd46f
title: Share Campaigns
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/campaigns_sharing.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.campaigns_sharing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5bec27a7b29832b721c8531c56e2f293637dc9761f89a7dcc3120e4b5365a974
description: Like all Salesforce objects, your sharing model governs campaigns access. To make sure that the right colleagues have access to the right campaigns, a campaign owner or Salesforce admin can extend sharing for your own campaigns one by one.
products:
  - Sales Cloud
release: "264"
---
# Share Campaigns

Like all Salesforce objects, your sharing model governs campaigns access. To make sure that the right colleagues have access to the right campaigns, a campaign owner or Salesforce admin can extend sharing for your own campaigns one by one.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Salesforce Lightning Experience and
                Salesforce Classic</p>
              <p style="margin-bottom:0;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>,
                <strong>Performance</strong>, <strong>Unlimited</strong>, and
                <strong>Developer</strong> Editions
              </p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d47419e75">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d47419e75 ">To view campaigns:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d47419e75 ">Read on campaigns</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d47419e75 ">To share campaigns:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d47419e75 ">
              <p>Read on campaigns</p>
              <p>AND</p>
              <p><strong class="uicontrol">Marketing
                  User</strong> selected in User
                Detail</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Campaign Owner on the
                record</p>
            </td>

          </tr>
        </tbody>
      </table>

A campaign’s members and related assets are also governed by org-wide sharing settings. A campaign owner can share a campaign with another user who can’t access certain related records.

When org-wide sharing settings are set to Public Full Access, the sharing options don't appear on individual campaigns because they can't be shared further.

1. Open a campaign record and click **Sharing** (1).
    
    ![Action menu that shows Sharing and Sharing Hierarchy labels highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/campaigns/sales_campaigns_sharing_menu_lex.png)
2. Click **Add**, and then select a user, group, role, or territory.
3. Save your work.

To view everyone with access to the campaign, open the action menu and select **Sharing Hierarchy** (2).

#### See Also

- [Set Your Internal Organization-Wide Sharing Defaults](https://help.salesforce.com/s/articleView?id=platform.admin_sharing.htm&type=5&language=en_US)