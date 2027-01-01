---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 244aac8a82d55b7990e54d253e317bdc2c11c8d06efb5542a4a6a056a1cd6116
title: Edit JSON in an Order Template (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_edit_json.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_edit_json.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ca119354cbbab1278f84d6b3c4040a917022ac770261863205e8cd44e04dbbf1
description: Make customizations to the order pages by modifying the default JSON.
products:
  - Consumer Goods
release: "264"
---
# Edit JSON in an Order Template (Enhanced Model)

Make customizations to the order pages by modifying the default JSON.

### Required Editions

If you’re upgrading the managed package, add these custom JSON fields under the Signature Process section to the page layout of the Order Template object in the Object Manager:

- Custom JSON for Free Items
- Custom JSON for Add Items
- Custom JSON for Order Items
- Custom JSON for Order Details
- Custom JSON for Order Page Header

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d98566e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d98566e60 ">To edit JSON:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d98566e60 ">
              <p>CGCloud Business Admin</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Business Admin</p>
            </td>
          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Order Templates**.
2. Select an order template, and then click **Edit**.
3. Edit the JSON in the custom JSON fields as needed, and then save your changes.
4. Similarly, modify the other custom JSON fields, if needed.

You can view the customizations in the Order Details section for an advanced order placed using the order template.