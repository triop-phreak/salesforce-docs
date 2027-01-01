---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f0274b67575c58a6912c3f5e02b7e0c524a1dfa63e741f733bed5ee3a932eea6
title: Create a Process Using the Update Member Details Process Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/bapi_task_update_member_details.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.bapi_task_update_member_details.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 136b7ef71b7939d93e424c01d10099f9eb34b2fc33da2c6aabe63b61c84c3393
description: The Update Member Details process template contains a set of rules and parameters that allow you to update member details on Loyalty Program Member and Contact records. You can create a process using the template and extend it based on your requirements. You can use the template to create multiple processes if you want to update member details based on different business scenarios.
products:
  - Loyalty Management
release: "264"
---
# Create a Process Using the Update Member Details Process Template

The Update Member Details process template contains a set of rules and parameters that allow you to update member details on Loyalty Program Member and Contact records. You can create a process using the template and extend it based on your requirements. You can use the template to create multiple processes if you want to update member details based on different business scenarios.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in&nbsp;<strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Orgs that have the B2C - Loyalty, B2C - Loyalty Plus, B2B - Loyalty, Loyalty Management - Growth, or Loyalty Management - Advanced license enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d55373e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d55373e72 ">To clone loyalty program process templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d55373e72 ">Loyalty Management permission set</td>

          </tr>
        </tbody>
      </table>

If you want to credit points to members for updating their membership details, create and activate a loyalty program process that credits points to members. The process type of the loyalty program process must be TransactionJournal and the journal type and subtype of the process must be a unique combination.

1. From the App Launcher, find and select **Loyalty Management**.
2. On the Loyalty Program list view, open the loyalty program for which you want to create the process.
3. Click **Loyalty Processes**.
4. On the Loyalty Program Processes related list, click **New**.
5. Select **Create from Template** and click **Next**.
6. Select **Update Member Details** and click **Next**.
7. Enter a name for the loyalty program process.
8. To credit points to members for updating their membership details, select the same journal type and journal subtype as that of the process that credits points to members for updating their membership details.
9. Save your changes.

A loyalty program process is created and it contains rule named Update Member Details. The process also contains parameters that are used in the rule. The rule contains two steps, one to update member’s Loyalty Program Member record and another to update member’s related Contact record. If you selected a journal type and subtype for the process, then a third step, Credit Points, is added to the rule. The Credit Points rule step runs the loyalty program process that you had already created to credit points to members for updating their membership details.

You can update the Update Member Details step based on your requirements or create additional rules for the process.

#### See Also

- [_Loyalty Management Developer Guide_: Update Member Details](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/connect_resources_update_member_details.htm)