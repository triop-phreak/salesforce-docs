---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0bb3cd04c9d9383698f9d5f54757dbd9e1c0677609650561779223e1da3fd61b
title: Create a Process Using Cancel Voucher Process Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/bapi_task_cancel_voucher_process_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.bapi_task_cancel_voucher_process_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 25eb87a57c2bf5a92e9df3bb1a932ff729c94edde2a4691a672751e070cc4bbb
description: Learn about the Cancel Voucher process template and its components. Also, understand how you can use the template to create a loyalty program process and execute the process.
products:
  - Loyalty Management
release: "264"
---
# Create a Process Using Cancel Voucher Process Template

Learn about the Cancel Voucher process template and its components. Also, understand how you can use the template to create a loyalty program process and execute the process.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in&nbsp;<strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Orgs that have the B2C - Loyalty, B2C - Loyalty Plus, B2B - Loyalty, Loyalty Management - Growth, or Loyalty Management - Advanced license enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d47363e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d47363e72 ">To clone loyalty program process templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d47363e72 ">Loyalty Management permission set</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Loyalty Management**.
2. On the Loyalty Program list view, open the loyalty program for which you want to create the process.
3. Click **Loyalty Processes**.
4. On the Loyalty Program Processes related list, click **New**.
5. Select **Create from Template**, and then click **Next**.
6. From the Voucher category templates, select **Cancel Voucher**, and then click **Next**.
7. Enter a name for the loyalty program process.
8. Save your changes.

The loyalty program process that’s created contains the Cancel Voucher rule and a set of parameters for the rule.

If necessary, customize the Cancel Voucher rule step or create additional rules for the process.

#### See Also

- [_Loyalty Management Developer Guide_: Cancel a Voucher](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/connect_resources_cancel_voucher.htm)