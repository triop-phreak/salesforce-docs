---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cac368570116a3ccbebe279b38f016d10d3a0a49cea59722e2ee718061d4ea2e
title: Give Service Users Access to Order Templates (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_assign_cg_cloud_service_users_permission_sets_to_use_order_templates_0.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_assign_cg_cloud_service_users_permission_sets_to_use_order_templates_0.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dfcba36098042a8637fc4c142589675c41243027fdded4be6ac0ad4a6c4cd7fc
description: Assign permission sets to Consumer Goods Cloud Service users to enable them to use the order templates in Consumer Goods Cloud.
products:
  - Consumer Goods
release: "264"
---
# Give Service Users Access to Order Templates (Enhanced Model)

Assign permission sets to Consumer Goods Cloud Service users to enable them to use the order templates in Consumer Goods Cloud.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud and Consumer Goods Cloud Service enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d109298e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d109298e64 ">To assign permissions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d109298e64 ">
              <p>CGCloud Business Admin</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Business Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
2. Select **CGCloud Service User**.
3. Copy the API name, **CGCloud\_Service\_User**.
4. Go to Object Manager, and then find and select **Order Template**.
5. Click **Fields & Relationships**, and then click **User Roles**.
6. In the Values section, paste the API name, CGCloud\_Service\_User, that you copied.
7. Save your changes.
8. Click **Record Types**, and then click **Order Entry**.
9. In the Picklists Available for Editing section, click **Edit** for User Roles.
10. From the Available Values list, move **CGCloud\_Service\_User** to the Selected Values list.
11. Save your changes.
12. From the App Launcher, find and select **Order Templates**.
13. Select any order template, and click **Edit**.
14. In the User Roles section, from the Available list, move **CGCloud\_Service\_User** to the Chosen list.
15. Save your changes.