---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7eca1517576531dc05ae4dd152e4a4d9482e0b491507de59a39c0752296dcb07
title: Add the Action to the Account Page for the Request Loan Payoff Statement Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_add_the_action_to_the_account_page_for_the_request_loan_payoff_statement_service_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_add_the_action_to_the_account_page_for_the_request_loan_payoff_statement_service_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e601d0b67d4e3b0ee5e97cb5b9b8ac07aeda017ec78e42d00f20888dffc8e473
description: To give your users quick access to the Request Loan Payoff Statement OmniScript, add the Request Loan Payoff Statement Action Launcher component to the account page layout.
products:
  - Financial Services
release: "264"
---
# Add the Action to the Account Page for the Request Loan Payoff Statement Service Process

To give your users quick access to the Request Loan Payoff Statement OmniScript, add the Request Loan Payoff Statement Action Launcher component to the account page layout.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d150243e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d150243e57 ">To add an action to the account page:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d150243e57 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

1. In Setup, click **Object Manager**.
2. In the Quick Find box, enter Account, and then select **Account**.
3. Click **Lightning Record Pages**, and select **Account Record Page**.
4. Click **Edit**.
5. On the Components tab, add **Action Launcher** to the record page.
6. In the properties pane, select the action launcher deployment that you created when you [created the Update Profile action](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_a_request_loan_payoff_statement_action.htm&release=264.0.0&type=5 "Create an Action Launcher deployment that uses the service process template to give your users quick access to the Request Loan Payoff Statement Omniscript. If you already have an Action Launcher deployment, add the Request Loan Payoff Statement Omniscript to it.").
7. Save your changes.

#### See Also

- [Salesforce Help: Action Launcher](https://help.salesforce.com/s/articleView?id=ind.the_action_launcher_component.htm&language=en_US)
- [Salesforce Trailhead: Build a Custom Record Page for Lightning Experience and Salesforce Mobile App](https://trailhead.salesforce.com/content/learn/modules/lightning_app_builder/lightning_app_builder_recordpage)