---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2216dc9fb6d80b19dfebbbba832d25c5cd0025e0e4d074627156ca589e8116bb
title: Create a Process Using Credit Points to Member Process Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/bapi_task_credit_points_process_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.bapi_task_credit_points_process_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d70274041bad4e922df88ccecd4d2f47fabd26cc2cea2ea8c207fe9e8d1ba1c1
description: The Credit Points to Members process template contains a rule and a set of parameters that allow you to credit the accrued points of the Loyalty Program Member. You can create a process using the template and extend it based on your requirements.
products:
  - Loyalty Management
release: "264"
---
# Create a Process Using Credit Points to Member Process Template

The Credit Points to Members process template contains a rule and a set of parameters that allow you to credit the accrued points of the Loyalty Program Member. You can create a process using the template and extend it based on your requirements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in&nbsp;<strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Orgs that have the B2C - Loyalty, B2C - Loyalty Plus, B2B - Loyalty, Loyalty Management - Growth, or Loyalty Management - Advanced license enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d22102e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22102e72 ">To clone loyalty program process templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22102e72 ">Loyalty Management permission set</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Loyalty Management**.
2. On the Loyalty Program list view, open the loyalty program for which you want to create the process.
3. Click **Loyalty Processes**.
4. On the Loyalty Program Processes related list, click **New**.
5. Select **Create from Template** and click **Next**.
6. From Transactional category, select **Credit Points to Member** and click **Next**.
7. Enter a name for the loyalty program process.
8. Select **Loyalty Program Currency** in which you want to credit points to the member’s points balance. For example, Reward Points, Tier Points.
9. Select the date from which the rule must start processing transaction journals and credit points to the member.
10. Save your changes.

A loyalty program process is created and it contains rule named Credit Points. The process also contains parameters that are used in the rule.

You can update the Credit Points rule step based on your requirements or create additional rules for the process.

#### See Also

- [_Loyalty Management Developer Guide_: Credit Points to Members](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/connect_resources_credit_points_to_members.htm)