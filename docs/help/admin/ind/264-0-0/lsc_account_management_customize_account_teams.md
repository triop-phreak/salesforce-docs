---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bff70cb74157096915028c81a62868fd8a0ed7c26e5312ac95d23a4dfcb2b7b2
title: Create an Account Team
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_account_management_customize_account_teams.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_account_management_customize_account_teams.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9fd892206a641edff09c0556767563383edc31f036e99839ffb6b38c16cb2595
description: Let team members view details of all the collaborators of an account across different territories. Choose which fields to display to the account team.
products:
  - Life Sciences
release: "264"
---
# Create an Account Team

Let team members view details of all the collaborators of an account across different territories. Choose which fields to display to the account team.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d162155e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d162155e67 ">To create account teams:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d162155e67 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

To create an account team, you must have territories set up, and accounts and users assigned to each territory.

1. Choose the fields that you want to display.
    1. From the object management settings for Users, select **Field Set**.
    2. Click **New**, and enter the field label.
        
        The field name is automatically populated. Note the field set’s API name. You need to add it in the Lightning App Builder.
    3. Enter where the field set is used.
    4. Save your changes.
    5. In the properties panel, move the fields that you want to display onto the editable part of the page.
    6. Save your changes.
2. On the Account’s record page, click ![Gear](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/advanced_therapy_user_gear.png) and select **Edit Page**.
3. In the Lightning App Builder, on the Additional Information tab, select the Account Team component.
4. In the Properties pane, for Field Set Name, enter the field set’s API name.
5. Save your changes.
6. Activate the page, and assign it as the org default.

#### See Also

- [Coordinating with Account Teams Across Territories](https://help.salesforce.com/s/articleView?id=ind.lsc_account_management_coordinate_account_teams.htm&release=264.0.0&type=5 "Sales reps, account managers, contact center agents, and medical team members are often assigned to different territories. To improve collaboration, users can share each other’s roles, departments, and contact information, all from the Account Teams account record page. You can set up an account team using business accounts or person accounts.")