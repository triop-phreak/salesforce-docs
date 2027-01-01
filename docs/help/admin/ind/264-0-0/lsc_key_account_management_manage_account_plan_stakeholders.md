---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5130c7d51ff3817b97409256ce9d9abf7e119a1af5e05a7b7a9f605eef7d7b31
title: Manage Account Plan Stakeholders
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_key_account_management_manage_account_plan_stakeholders.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_key_account_management_manage_account_plan_stakeholders.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6e52c723455442960fb88ba2ca27b958b5d740772596c0d360abc9268f1bf89d
description: Influence your account’s decision-making policies by adding stakeholders to an account plan. Enhance your account plans by assigning actions and participants to your stakeholders.
products:
  - Life Sciences
release: "264"
---
# Manage Account Plan Stakeholders

Influence your account’s decision-making policies by adding stakeholders to an account plan. Enhance your account plans by assigning actions and participants to your stakeholders.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d23580e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23580e68 ">To add stakeholders to account plans:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23580e68 ">Life Sciences Key Account Management permission set</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Add a Key Account Management Quick Action Button to a Page Layout](https://help.salesforce.com/s/articleView?id=ind.lsc_key_account_management_configure_quick_action_buttons.htm&release=264.0.0&type=5 "Configure quick action buttons to let account managers add stakeholders to an account plan and connect participants and stakeholders.")

## Add a Stakeholder to an Account Plan

A stakeholder can be another client or person whose influence helps a company grow, such as an intermediary from the buyer’s group who influences the buyer’s decision.

To add a stakeholder, the Account or Contact record page must include picklist values for Role Type, Influencer Level, and Strength.

1. From the App Launcher, find and select the Account Plan record that you want to add the stakeholder to.
2. On the Related tab, under Account Plan Stakeholder, click **New**.
    
    On a mobile device, you can add stakeholders from other accounts aligned to your territory, from users set up as Account or Contact records aligned to your territory, or by importing from another account plan.
3. Select the stakeholder’s Account or Contact record.
4. Select a role type.
5. Specify the influencer level and strength of the stakeholder.
6. Save your changes.

## Add a Stakeholder-Related Action to a Plan

Help an account plan participant complete assignments that are associated with a stakeholder.

1. From the App Launcher, find and select the Account Plan Stakeholder record that you want to add the action to.
2. On the Related tab, under Account Plan Stakeholder, click **New**.
3. In Action Reference Record, choose an action plan, action plan item, or assessment task.
4. Select the stakeholder that you want to execute the action for.
5. Save your changes.

## Associate a Product with a Stakeholder

Identify the product that you want to involve the stakeholder with.

1. From the App Launcher, find and select the Account Plan Stakeholder record that you want to add the action to.
2. On the Related tab, under Account Plan Stakeholder, click **New**.
3. Select a sellable product item or non-sellable Life Sciences marketable product.
4. Select the stakeholder that you want to associate the product with.
5. Save your changes.

## Assign a Participant to a Stakeholder

Enable a plan participant to work directly with a stakeholder in an account plan.

Assigning a participant to a stakeholder creates an Account Plan Participant Stakeholder junction record.

1. From the App Launcher, find and select the Account Plan Stakeholder record that you want to assign a participant to.
2. In the record's highlights panel, click **Assign or Unassign Participant**.
3. Select the account plan participant to assign to the stakeholder.
4. Save your changes.

## Import a Stakeholder from a Related Account Plan

Maximize the effectiveness of your account plan by importing stakeholders from related account plans.

To import stakeholders, the Import Stakeholder button must be added to the Account Plan page layout.

1. From the App Launcher, find and select the Account Plan record that you want to import a stakeholder to.
2. In the Account Plan record's highlights panel, click **Import Stakeholder**.
3. Select an account plan and the stakeholder.
4. Click **Import**.