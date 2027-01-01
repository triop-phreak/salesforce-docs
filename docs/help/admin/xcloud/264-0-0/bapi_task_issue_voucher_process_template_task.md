---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 71882d52f0700d1e4b11e8f7320ec9a115194d0477fb47e6a79d1e3c3446186d
title: Create a Process Using Issue Voucher Process Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/bapi_task_issue_voucher_process_template_task.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.bapi_task_issue_voucher_process_template_task.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: af8463294bb3680956ad7f1c6807922775ba63c7a4d826f6fa5132dc10a32c12
description: The Issue Voucher process template contains a rule and a set of parameters that allow you to issue vouchers to your loyalty program members and contacts. You can create a process using the template and extend it based on your requirements.
products:
  - Loyalty Management
release: "264"
---
# Create a Process Using Issue Voucher Process Template

The Issue Voucher process template contains a rule and a set of parameters that allow you to issue vouchers to your loyalty program members and contacts. You can create a process using the template and extend it based on your requirements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in&nbsp;<strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Orgs that have the B2C - Loyalty, B2C - Loyalty Plus, B2B - Loyalty, Loyalty Management - Growth, or Loyalty Management - Advanced license enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d15221e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15221e72 ">To clone loyalty program process templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15221e72 ">Loyalty Management permission set</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Loyalty Management**.
2. On the Loyalty Program list view, open the loyalty program for which you want to create the process.
3. Click **Loyalty Processes**.
4. On the Loyalty Program Processes related list, click **New**.
5. Select **Create from Template** and click **Next**.
6. From the Voucher category templates, select **Issue Voucher** and click **Next**.
7. Enter a name for the loyalty program process.
8. The Voucher Definition stores the key voucher information. Select the name of the voucher definition from the list.
9. Save your changes.

A loyalty program process is created and it contains rule named Issue Voucher. The process also contains parameters that are used in the rule.

You can update the Issue Voucher rule step based on your requirements or create additional rules for the process.

#### See Also

- [_Loyalty Management Developer Guide_: Issue a Voucher](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/connect_resources_issue_voucher.htm)