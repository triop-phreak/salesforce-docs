---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cd53223deec4687e9471052acf9fce66b7cadb272446fdef2281bd362018734d
title: Modify Inventory Aging Days
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_analytics_app_modify_inventoryagingdays.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_analytics_app_modify_inventoryagingdays.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1fdd1e39436cf758d6e6dfa94e0121e69cd1b9a3df1b9f27a89a3e8831b95d44
description: Analytics for Automotive categorizes the inventory items as aging inventory if they remain unsold for more than a specific number of days. By default, the days to consider an item as aging inventory is 60 days. You can modify the default value based on your business needs.
products:
  - Automotive
release: "264"
---
# Modify Inventory Aging Days

Analytics for Automotive categorizes the inventory items as aging inventory if they remain unsold for more than a specific number of days. By default, the days to consider an item as aging inventory is 60 days. You can modify the default value based on your business needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions where Automotive Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d40563e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d40563e66 ">To edit default values in Analytics for Automotive app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40563e66 ">CRM Analytics Plus Admin and Manufacturing Analytics Admin</td>

          </tr>
        </tbody>
      </table>

To modify the default value:

1. Open **Automotive Analytics** recipe, search, and find **Transform: Calculate IsVehicleFlag and Age** node.
2. Click **Edit Transformation for Calculate IsAging Flag**.
3. Replace 60 with the required number of days in the Expression editor.
4. Click **Apply**.
5. Click **Save**.