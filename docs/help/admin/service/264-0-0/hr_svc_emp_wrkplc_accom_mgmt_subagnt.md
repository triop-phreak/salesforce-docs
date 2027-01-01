---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e9cf9b874566c39ae4d5394e74293a6a9b04638897747889da262eefd63fd093
title: Employee Workplace Accommodation Management Subagent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/hr_svc_emp_wrkplc_accom_mgmt_subagnt.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.hr_svc_emp_wrkplc_accom_mgmt_subagnt.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b79d26425eb87bedf08227509b85cfeb82e509b1f254b1f7c883d530207c78dc
description: Handle employee actions related to requesting workplace accommodations and tracking accommodation request status.
products:
  - Service Cloud
release: "264"
---
# Employee Workplace Accommodation Management Subagent

Handle employee actions related to requesting workplace accommodations and tracking accommodation request status.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d43992e55">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d43992e55 ">To enable agents in Salesforce:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d43992e55 ">
            <p dir="ltr">Manage AI Agents AND Employee Service: Agentforce</p>
            <p dir="ltr">OR</p>
            <p style="margin-bottom:0;" dir="ltr">Customize Application</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d43992e55 ">To build and manage HR service agents:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d43992e55 ">
            <p dir="ltr">Manage Agentforce Service Agents AND Manage AI Agents</p>
            <p dir="ltr">OR</p>
            <p style="margin-bottom:0;" dir="ltr">Customize Application</p>
          </td>

        </tr>
      </tbody>
    </table>

## Subagent Details

This topic contains potentially sensitive actions. To use this topic, customize this action according to your business’s security requirements. See [Maintain Trust with Agentforce Actions](https://help.salesforce.com/s/articleView?id=service.service_agentforce_trusted_private_actions.htm&type=5&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">EmployeeWorkplaceAccommodationManagement</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Included Agent Tools</td><td class="slds-cell-wrap" style="vertical-align:top;">Request Workplace Accommodation</td></tr></tbody></table>

## Considerations

- Verify that the required Service Catalog Items (SCIs) are set up and active in your org.