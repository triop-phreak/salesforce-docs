---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3dec58864569deecb9696db6274d7856bd9f8c9f16f08aa4bdae6e424abfbba7
title: Employee Direct Deposit Management Subagent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/es_employee_direct_deposit_management_topic.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.es_employee_direct_deposit_management_topic.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0aa22b75034b83d0baf6665023dc220332be5d29ada1fccbe0c6a34816429337
description: Handle employee actions related to fetching or updating direct deposit details.
products:
  - Service Cloud
release: "264"
---
# Employee Direct Deposit Management Subagent

Handle employee actions related to fetching or updating direct deposit details.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d40025e55">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d40025e55 ">To enable agents in Salesforce:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40025e55 ">
            <p dir="ltr">Manage AI Agents AND Employee Service: Agentforce</p>
            <p dir="ltr">OR</p>
            <p style="margin-bottom:0;" dir="ltr">Customize Application</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d40025e55 ">To build and manage HR service agents:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40025e55 ">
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

            <td class="slds-cell-wrap" style="vertical-align:top;">EmployeeDirectDepositManagement</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Included Agent Tools</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p dir="ltr"><a href="https://help.salesforce.com/s/articleView?id=service.es_get_direct_deposit_details_action.htm&amp;language=en_US" target="_blank">Get Direct Deposit Details</a></p>
              <p style="margin-bottom:0;" dir="ltr"><a href="https://help.salesforce.com/s/articleView?id=service.es_submit_direct_deposit_details_action.htm&amp;language=en_US" target="_blank">Update Direct Deposit Details</a></p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)

Note In the Employee Direct Deposit Management subagent, you can't delete direct deposit details.

## Considerations

- To set up the topic, replace placeholder values in the instruction with relevant values:
    - Replace <Named Credential> with the named credential to connect the Mule application with Workday.
    - Replace <productid> with the Unified Catalog Product2 ID that you created.
- With this subagent, you can only update existing direct deposit account details. You can’t set up a direct deposit account or delete an existing account. ser can access.