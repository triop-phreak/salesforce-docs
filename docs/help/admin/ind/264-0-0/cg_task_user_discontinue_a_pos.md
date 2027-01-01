---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3c2ed8594d54e876675c63f7b35027cf8cac0391121d8e166258497511f9026a
title: Discontinue a POS
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_user_discontinue_a_pos.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_user_discontinue_a_pos.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 058fb138f1b553d85a406adb2f956b6eac5b27ffd7490273423a73e051488f2d
description: Discontinue a POS when it is no longer applicable or when its products expire. For example, POS for seasonal products, non-moving or obsolete products.
products:
  - Consumer Goods
release: "264"
---
# **Discontinue a POS**

Discontinue a POS when it is no longer applicable or when its products expire. For example, POS for seasonal products, non-moving or obsolete products.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d14759e41">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14759e41 ">To discontinue a POS:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14759e41 ">
              <p>CGCloud Sales User</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Sales User AND CGCloud Retail User</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and go to **Accounts**.
2. Select an account.
3. On the Related tab of the account, in the POS section, click **View** next to the POS record that you want to discontinue.
4. Click **Discontinue**.

If you discontinue a POS that has an expiry date in the future, the application automatically expires the POS. The Valid Thru date is updated to set the expiration of the POS to the date that it was discontinued.