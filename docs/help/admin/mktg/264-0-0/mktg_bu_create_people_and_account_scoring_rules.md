---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b6d441bdaaea63e1e3c1115ca1ded500d0173e6a54a791fb31f19a34a5ca2d81
title: Create People and Account Scoring Rules for a Business Unit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_bu_create_people_and_account_scoring_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_bu_create_people_and_account_scoring_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f4504a1c031964a7ef09a87e0b6c3734e3ac950d8d4f7a1000b5c91fbfb3e25a
description: To begin scoring leads, contacts, prospects, and accounts, create scoring models and use default scoring rules or customize them. When you create a scoring model or scoring rule for a business unit, you work from the business unit settings page instead of the main scoring model page in Salesforce Setup. Otherwise, the steps are the same.
products:
  - Marketing
release: "264"
---
# Create People and Account Scoring Rules for a Business Unit

To begin scoring leads, contacts, prospects, and accounts, create scoring models and use default scoring rules or customize them. When you create a scoring model or scoring rule for a business unit, you work from the business unit settings page instead of the main scoring model page in Salesforce Setup. Otherwise, the steps are the same.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Salesforce <strong class="uicontrol">Enterprise</strong> and <strong class="uicontrol">Unlimited</strong> Editions with Marketing Cloud Next <strong class="uicontrol">Advanced</strong> Edition</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d34741e69">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34741e69 ">To manage and publish scoring models:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34741e69 ">
              <p>Configure Marketing Cloud Scoring Models</p>
              <p>AND</p>
              <p style="margin-bottom:0;"><span>Data Cloud Architect</span></p>
            </td>

          </tr>
        </tbody>
      </table>

1. Create [identity resolution rulesets for the Individual and Account objects](https://help.salesforce.com/s/articleView?id=mktg.mktg_bu_configure_identity_resolution_rulesets.htm&release=264.0.0&type=5 "Identity resolution is a critical step to organizing and unifying your data. Usually, when your data originates from many systems, it’s modeled and labeled differently in each place. Identity resolution rulesets define the relationships among data model objects (DMOs) and their fields. After you configure these rules, Data Cloud can organize and reference related and duplicate data into unified individual records that marketers can use to target audiences.").
2. Create a scoring model.
    1. From Setup, in the Quick Find box, enter Business Units and select **Business Units**.
    2. From the Business Units list page, select a business unit.
    3. In the Optimization and Personalization section, click **Scoring Models**, and then click **New**.
    4. Follow steps 2–7 of [Create a Scoring Model](https://help.salesforce.com/s/articleView?id=mktg.mktg_data_scoring_setup.htm&language=en_US).
3. Create custom scoring rules.
    1. In the **Scoring Rules** section of your business unit settings, select a scoring model.
    2. Follow steps 2–8 of [Create a Custom Scoring Rule](https://help.salesforce.com/s/articleView?id=mktg.mktg_data_scoring_setup.htm&language=en_US).

For more information, including important considerations and how to create more complex rules, see [Score People and Accounts in Marketing Cloud Next](https://help.salesforce.com/s/articleView?id=mktg.mktg_data_scoring_parent.htm&type=5&language=en_US).