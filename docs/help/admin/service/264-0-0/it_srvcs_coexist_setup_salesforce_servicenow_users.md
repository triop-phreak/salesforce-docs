---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1aa5aa063031f3c53ae897ee03cd1543cc685793b6c3211f4f54fd51812b6033
title: Set Up Salesforce and ServiceNow Users for Coexist
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_coexist_setup_salesforce_servicenow_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_coexist_setup_salesforce_servicenow_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 42cacda55128749915386495a0466bd23f9f998bd914d9953c34b5b8ebc0e981
description: For each employee who uses the ServiceNow IT Assistance Agent, verify or create a ServiceNow user and a Salesforce Unified Employee user. Use the same email address on both user records.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Set Up Salesforce and ServiceNow Users for Coexist

For each employee who uses the ServiceNow IT Assistance Agent, verify or create a ServiceNow user and a Salesforce Unified Employee user. Use the same email address on both user records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d66031e59">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d66031e59 ">To create and edit Salesforce users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d66031e59 ">Manage Internal Users</td>

          </tr>
        </tbody>
      </table>

Identify the employees who use the ServiceNow IT Assistance Agent. If you can't create or update users in the connected ServiceNow instance, work with a ServiceNow admin who has the `user_admin` role.

Employees who already use ServiceNow can keep their existing user records. Start with those records so that you can use their email addresses when you review or create the corresponding Salesforce users. Use the Unified Employee license for Salesforce employee users.

1. In ServiceNow, find the user record for each employee who will use Coexist with ServiceNow.
    
    For an existing user, confirm that **Active** is selected and **Email** contains the employee's work email address. Update the record if either condition isn't met.
2. If an employee has no ServiceNow user, follow the steps in [Create User](https://www.servicenow.com/docs/r/platform-administration/user-administration/t_CreateAUser.html) to create one.
    
    Enter the employee's work email address in **Email** and select **Active**.
3. Assign the `snc_basic_auth_api_access` role to each ServiceNow user who uses Coexist with ServiceNow.
4. In Salesforce, from Setup, enter Users in the Quick Find box, select **Users**, and find each employee's user record.
    
    For an existing user, confirm that **Active** is selected and **Email** matches the ServiceNow user record. If either value needs updating, follow the steps in [Edit Users](https://help.salesforce.com/s/articleView?id=platform.editing_users.htm&type=5&language=en_US).
5. For a new Unified Employee user, follow the employee-creation steps in [Set Up Employees for IT Services](https://help.salesforce.com/s/articleView?id=service.it_srvcs_create_emp_users.htm&release=264.0.0&type=5 "To set up your employees, first create a user with the Unified Employee license and then designate them as an employee.").
    
    Use the email address on the employee's ServiceNow user record. Coexist matches user records by email address when it identifies requesters, incident callers, and approvers. The Salesforce username doesn't have to match the ServiceNow email address.