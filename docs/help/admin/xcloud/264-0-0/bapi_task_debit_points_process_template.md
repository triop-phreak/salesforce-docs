---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6d4ac90fb785d8c529dab0375d30a244230d747f7d63561124eab523cba13bfa
title: Create a Process Using Debit Points from Member Process Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/bapi_task_debit_points_process_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.bapi_task_debit_points_process_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d6126c622b0c0ff5acde3e77979f04506191b9901e7aac72e432df09a165cba7
description: The Debit Points from Member process template contains a rule and a set of parameters that allow you to debit points from the points balance of a Loyalty Program Member. You can create a process using the template and extend it based on your requirements.
products:
  - Loyalty Management
release: "264"
---
# Create a Process Using Debit Points from Member Process Template

The Debit Points from Member process template contains a rule and a set of parameters that allow you to debit points from the points balance of a Loyalty Program Member. You can create a process using the template and extend it based on your requirements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in&nbsp;<strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Orgs that have the B2C - Loyalty, B2C - Loyalty Plus, B2B - Loyalty, Loyalty Management - Growth, or Loyalty Management - Advanced license enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d62755e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d62755e72 ">To clone loyalty program process templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d62755e72 ">Loyalty Management permission set</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Loyalty Management**.
2. On the Loyalty Program list view, open the loyalty program for which you want to create the process.
3. Click **Loyalty Processes**.
4. On the Loyalty Program Processes related list, click **New**.
5. Select **Create from Template** and click **Next**.
6. From Transactional category, select **Debit Points from Member** and click **Next**.
7. Enter a name for the loyalty program process.
8. Select the **Loyalty Program Currency** in which you want to debit the points from the member’s points balance. For example, Reward Points, Tier Points.
9. Select the date from which the rule starts processing transaction journals and debits points from the member’s point balance.
10. Save your changes.

A loyalty program process is created and it contains a rule named Debit Points. The process also contains parameters that are used in the rule.

You can update the Debit Points rule step based on your requirements or create additional rules for the process. See the Debit Points in [Loyalty Program Process Rule Actions](https://help.salesforce.com/s/articleView?id=xcloud.promotion_setup_rule_actions.htm&release=264.0.0&type=5 "Trigger a range of actions for transaction journals that are processed by a rule. Depending on the business scenario of the rule, you can either trigger actions independent of any conditions or add actions as child steps of conditions.").

#### See Also

- [_Loyalty Management Developer Guide_: Debit Points from Members](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/connect_resources_debit_points_to_members.htm)