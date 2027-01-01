---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3ab53fb68dd0bd3c2c44d67074f1734312081cf4c488671b8c75898b1c9fb41b
title: Set Up Request Loan Payoff Statement as a Self-Service Process for Retail Banking
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_set_up_request_loan_payoff_statement_as_a_self_service_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_set_up_request_loan_payoff_statement_as_a_self_service_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cfa8bb95874a559f79986d28b50f6afd1965d5fd26b0184b488f8118e0c0ab31
description: Configure a self-service portal by using the Financial Services Client Portal template and give your community users a self-guided process ‌to request for ‌a loan payoff statement.
products:
  - Financial Services
release: "264"
---
# Set Up Request Loan Payoff Statement as a Self-Service Process for Retail Banking

Configure a self-service portal by using the Financial Services Client Portal template and give your community users a self-guided process ‌to request for ‌a loan payoff statement.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d260381e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d260381e57 ">To set up the Request Loan Payoff Statement self-service process:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d260381e57 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

Before you begin, [set up and configure the Request Loan Payoff Statement service process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_configure_self_service_for_retail_banking_service_processes.htm&language=en_US).

1. Configure the Request Loan Payoff Statement service process for self-service on the Financial Services Client Portal. Complete the steps in the [Configure Self-Service for Standard Retail Banking Service Processes](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_configure_self_service_for_retail_banking_service_processes.htm&language=en_US) topic.
2. Assign user permissions to access Named Credentials and External Credentials.
    1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
    2. Edit the cloned community user profile.
    3. In the Administrative Permissions section, select **Allows users to modify Named Credentials and External Credentials**.
    4. Save your changes.