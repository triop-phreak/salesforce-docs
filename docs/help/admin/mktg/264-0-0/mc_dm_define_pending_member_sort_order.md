---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 29cbbbf7a2576fad49dc1602c20d0d01d468640979c47f284019b3458f396a8c
title: Customize Pending Member Table
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dm_define_pending_member_sort_order.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dm_define_pending_member_sort_order.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1ee6da9a966008e98850cd7fb3a35c0516fd5c433b1faa2424034c59485ee2d6
description: After contacts, leads, or person accounts are added to campaigns, standard Distributed Marketing users review pending campaign members to personalize content and to approve or reject them for receiving messages. You can add fields to the pending member table to provide context when personalizing and approving campaign members. By default, the list of pending campaign members is sorted by the creation date, which is when the member was added to the campaign.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Customize Pending Member Table

After contacts, leads, or person accounts are added to campaigns, standard Distributed Marketing users review pending campaign members to personalize content and to approve or reject them for receiving messages. You can add fields to the pending member table to provide context when personalizing and approving campaign members. By default, the list of pending campaign members is sorted by the creation date, which is when the member was added to the campaign.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d22203e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22203e38 ">To customize the pending member table:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22203e38 ">DMAdministrator License permission set and Administrator permission (mcdm_15
              namespace) or DMStandard License permission set and Standard permission (mcdm_15 namespace)
              is required. </td>

          </tr>
        </tbody>
      </table>

1. In Salesforce, navigate to a campaign and select **Segmented Send**.
2. On the Pending Member Campaign Table, click the settings gear and then click **Select Fields to Display**.
3. Move fields between **Available Fields** and **Visible Fields** using the left and right arrows.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_tip.png)
    
    Tip You can’t remove Created Date or Name fields, but you can change where they show up in the table.
4. Reorder the fields using the up and down arrows.
5. Select **Save**.

#### See Also

- [Manage Custom Settings Data](https://help.salesforce.com/s/articleView?id=platform.cs_manage_data.htm&language=en_US)