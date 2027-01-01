---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 314b703420c649ba87e6ba38fb9fecc59cc3971e33ba0311e5d72c27d552b30b
title: Employee Payroll Management Subagent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/hr_svc_emp_pyrl_mgmt_subagnt.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.hr_svc_emp_pyrl_mgmt_subagnt.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ba12c2914c966474a6fda9b274b30e7987ab4ee878fff980e24f0e79868bb334
description: Handles requests related to viewing employee pay period schedules and paycheck records for a pay period, including earnings, deductions, taxes, and informational records. Also explains pay variances between periods, identifies paycheck discrepancies, and verifies whether specific pay adjustments or bonuses were applied.
products:
  - Service Cloud
release: "264"
---
# Employee Payroll Management Subagent

Handles requests related to viewing employee pay period schedules and paycheck records for a pay period, including earnings, deductions, taxes, and informational records. Also explains pay variances between periods, identifies paycheck discrepancies, and verifies whether specific pay adjustments or bonuses were applied.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d191602e55">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d191602e55 ">To enable agents in Salesforce:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d191602e55 ">
            <p dir="ltr">Manage AI Agents AND Employee Service: Agentforce</p>
            <p dir="ltr">OR</p>
            <p style="margin-bottom:0;" dir="ltr">Customize Application</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d191602e55 ">To build and manage HR service agents:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d191602e55 ">
            <p dir="ltr">Manage Agentforce Service Agents AND Manage AI Agents</p>
            <p dir="ltr">OR</p>
            <p style="margin-bottom:0;" dir="ltr">Customize Application</p>
          </td>

        </tr>
      </tbody>
    </table>

## Subagent Details

This topic contains potentially sensitive actions. To use this topic, customize this action according to your business’s security requirements. See [Maintain Trust with Agentforce Actions](https://help.salesforce.com/s/articleView?id=service.service_agentforce_trusted_private_actions.htm&type=5&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">API Name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">EmployeePayrollManagement</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Included Agent Actions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Get Pay Period</li>

                <li>Get Worker Paychecks</li>

                <li>Get Payroll Discrepancy</li>

                <li>Verify Pay Adjustments</li>

                <li>Report Payroll Discrepancy</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>