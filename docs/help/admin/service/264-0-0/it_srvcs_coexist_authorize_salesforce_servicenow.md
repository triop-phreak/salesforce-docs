---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 58f3755d3b5e68f0f58bf93a2579a44199af4570e8abd884cc86f2f6f8eb8bfc
title: Authorize Salesforce to Access ServiceNow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_coexist_authorize_salesforce_servicenow.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_coexist_authorize_salesforce_servicenow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 78c08df894f67cdfd832e8f0db23f2a3a01d83c483fc7fb8dd880f47ab8e2a54
description: Authorize Salesforce to use your ServiceNow credentials so that the ServiceNow IT Assistance Agent can access ServiceNow on your behalf.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Authorize Salesforce to Access ServiceNow

Authorize Salesforce to use your ServiceNow credentials so that the ServiceNow IT Assistance Agent can access ServiceNow on your behalf.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d53029e59">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d53029e59 ">To authorize the per-user ServiceNow connection:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d53029e59 ">
              <p>Access to the ServiceNow external-credential principal</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Read, Create, Edit, and Delete on User External Credentials</p>
            </td>

          </tr>
        </tbody>
      </table>

Your Salesforce admin must [configure the per-user ServiceNow connection](https://help.salesforce.com/s/articleView?id=service.it_srvcs_coexist_configure_per_user_servicenow_connection.htm&release=264.0.0&type=5 "As a Salesforce admin, create a per-user ServiceNow credential, grant employees access to it, and create the connection that Coexist with ServiceNow uses.") and assign its permission set to you. Your admin also configures the employee portal and authorization action following the steps in [Configure Employee Authorization for Coexist](https://help.salesforce.com/s/articleView?id=service.it_srvcs_coexist_configure_employee_authorization.htm&release=264.0.0&type=5 "As a Salesforce admin, configure the employee portal and authorization action so that employees can authorize ServiceNow access from a conversation with the ServiceNow IT Assistance Agent."). Have your employee portal sign-in details and ServiceNow credentials ready.

Every employee who uses Coexist must complete this authorization. Being assigned the permission set gives you access to the connection, but it doesn't authorize Salesforce to use your ServiceNow identity.

1. In Slack or Microsoft Teams, open the ServiceNow IT Assistance Agent and ask for help with a ServiceNow task.
    
    If you haven't authorized access, the agent provides an authorization link.
2. Open the authorization link in your browser.
3. Log in to ServiceNow with your own account, if prompted.
4. Review the application's request to connect to your ServiceNow account, and click **Allow**.
5. On the employee portal login page, log in with the Salesforce employee account that you use with the agent, if prompted.
    
    If you already have an active session, you might not be prompted to log in again.
6. On the **Confirm External Access** page, verify that you're logged in with your employee account, and click **Confirm**.
7. Return to the same conversation with the agent and tell it that you've completed authorization to continue your request.