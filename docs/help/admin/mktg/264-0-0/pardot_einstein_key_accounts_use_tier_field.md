---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d539dc3d8b5d08cad83c192dbfecac130a299220bf25fcf5e319a02c615f9c46
title: Use the Account Tier Field in Automations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_einstein_key_accounts_use_tier_field.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_einstein_key_accounts_use_tier_field.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c0b6643f0d9ef29355411d908f0aab179b89a3e0095ec9275ff5c34faeaa78a1
description: After an admin sets up the account tier field to work with Account Engagement automations, you can use it as a filter for automation rules, dynamic lists, and in Engagement Studio.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Use the Account Tier Field in Automations

After an admin sets up the account tier field to work with Account Engagement automations, you can use it as a filter for automation rules, dynamic lists, and in Engagement Studio.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Account Engagement <strong>Advanced</strong> and <strong>Premium</strong> Editions</span> with Salesforce <strong>Enterprise</strong>, <strong>Performance</strong>, or <strong>Unlimited</strong> Edition</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d84942e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d84942e75 ">To select a custom field in automation rules and segmentation lists:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d84942e75 ">
              <p><span>Account Engagement Administrator or Marketing
                  role</span></p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CRM User, Sales User, or Services User with Marketing User selected in User
                Details</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Create or edit an automation rule or segmentation rule.
2. To add a rule, click **+**.
3. In the first dropdown menu, select **Prospect account field**.
4. In the second dropdown, select **Account Tier**.
    
    ![Rule form shows the dropdowns filled out with Prospect account field and Account Tier.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/pardot/images/rn_pardot_ekai_automation_rule.png)
5. Select an operator and enter a value of A, B, C, or D.
    
    Enter multiple values separated by commas.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_tip.png)

Tip To use the field in Engagement Studio, create a dynamic list that includes the account tier segmentation rule. Then, add a rule step in Engagement Studio and select the dynamic list that you created.