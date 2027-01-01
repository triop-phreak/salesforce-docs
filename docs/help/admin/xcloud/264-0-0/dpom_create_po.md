---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bcc1800b2fe3de02486b5bdd51b56567efe2ebf7fa7c9f0b97526523f69afb46
title: Create Purchase Orders
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/dpom_create_po.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.dpom_create_po.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b360fee16974c60a6507ad43a53f46694be932a850ee4d0e6b93bcfbdb28ab67
description: Purchase Orders serve as the primary record for tracking transactions between your organization and your suppliers or distributors.
products:
  - Manufacturing
  - Automotive
release: "264"
---
# Create Purchase Orders

Purchase Orders serve as the primary record for tracking transactions between your organization and your suppliers or distributors.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions in Manufacturing Cloud and Automotive Cloud, with <a href="https://help.salesforce.com/s/articleView?id=xcloud.dpom_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and the permission sets that you need to set up and use Distributor Purchase Order Management.">required add-ons</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d953e76">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d953e76 ">To create and manage Purchase Orders:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d953e76 ">Purchase Order Management</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, select **Purchase Orders** and click **New**.
2. Select the Purchase Order Type (for example, Standard Purchase Order).
3. Provide the Buyer Account and Supplier Account details.
4. Enter the Requested Delivery Date and Shipping Address.
5. Click **Save**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-distributor_po_management-264-0-0-production-enus/0f39f907-44d1-47a0-b99d-9940e2f2f9b9/images/icon_note.png)

Note

- You can't edit the Total Amount field manually or update it using external integrations, because it's a system-calculated roll-up.
- After you change a Purchase Order's status to any status other than Draft, most fields become read-only to protect the integrity of the transaction. On submitted orders, you can edit only custom fields, comments, and additional information fields.