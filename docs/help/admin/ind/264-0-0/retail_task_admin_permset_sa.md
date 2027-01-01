---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: caf09ccab7ce7a11aa0de1843276b3758845ab75b9b23c5c679a8411a4bebb63
title: Assign Sales Agreement Permission Sets to Users (Base Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/retail_task_admin_permset_sa.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.retail_task_admin_permset_sa.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 863d8c7e536a82d6562cc3ec4108c7f60e91c4bdf6424e75f4d95c8872763497
description: A sales agreement provides you insight into products, prices, discounts, and quantities. With an integrated sales experience, you can also track your planned and actual quantities and revenues with real-time updates from orders and contracts. Assign the Sales Agreements permission set to your users to provide access to sales agreements that integrate with orders and contracts.
products:
  - Consumer Goods
release: "264"
---
# Assign Sales Agreement Permission Sets to Users (Base Model)

A sales agreement provides you insight into products, prices, discounts, and quantities. With an integrated sales experience, you can also track your planned and actual quantities and revenues with real-time updates from orders and contracts. Assign the Sales Agreements permission set to your users to provide access to sales agreements that integrate with orders and contracts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d102204e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d102204e64 ">To assign permission sets</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d102204e64 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Before assigning the permission set to your users, make sure Sales Agreements is enabled for your org.

1. In Setup, search for Permission Sets in the Quick Find box.
2. On the Permission Sets page, click the link Manufacturing Cloud Sales Agreements. You can clone the permission set if required.
3. Select **Manage Assignments**.
    
    You can see the list of all users having the permission set. To add a user, click **Add Assignments**.