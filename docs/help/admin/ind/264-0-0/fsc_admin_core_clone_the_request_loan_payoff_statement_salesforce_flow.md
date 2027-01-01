---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eccbf380a317290d9fddf424be53cdcb43d15c6f0b89de27327cff985ebb7f92
title: Clone the Request Loan Payoff Statement Salesforce Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_clone_the_request_loan_payoff_statement_salesforce_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_clone_the_request_loan_payoff_statement_salesforce_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 999430a480a395e438cbab1e594b28704996b737c2a2df546142a8d40a4fd268
description: Use the Process Loan Payoff Statement Request flow orchestration to show your users the step-by-step instructions for submitting a Loan Payoff Statement request for a client. Customize the flow to meet your business needs.
products:
  - Financial Services
release: "264"
---
# Clone the Request Loan Payoff Statement Salesforce Flow

Use the Process Loan Payoff Statement Request flow orchestration to show your users the step-by-step instructions for submitting a Loan Payoff Statement request for a client. Customize the flow to meet your business needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d224704e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d224704e57 ">To clone the Request Loan Payoff Statement flow:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d224704e57 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

The Process Loan Payoff Statement Request orchestration notifies the account that a loan payoff statement request was made and attempts to process the request. If the attempt is successful, the orchestration closes the associated case and notifies the account. If the attempt fails, the orchestration notifies the case owner.

Customize and add the Process Loan Payoff Statement Request orchestration to the Request Loan Payoff Statement service process.

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Click **New Flow**.
3. Click **Use a Template**.
4. Select the **Process Loan Payoff Statement Request** orchestration and click **Create**.
5. Save your changes.
6. Enter a label and a description for the orchestration.
7. Enter ProcessLoanPayoffStmt as the API name for the orchestration.
8. Save your changes.
9. Refresh the Process Loan Payoff Statement Request orchestration page.
10. Save and activate the Request Loan Payoff Statement flow orchestration.

#### See Also

- [Salesforce Help: Automate Tasks with Flows](https://help.salesforce.com/s/articleView?id=platform.flow.htm&language=en_US)
- [Salesforce Help: Customize What Happens When a Flow Fails](https://help.salesforce.com/s/articleView?id=platform.flow_build_logic_fault.htm&language=en_US)