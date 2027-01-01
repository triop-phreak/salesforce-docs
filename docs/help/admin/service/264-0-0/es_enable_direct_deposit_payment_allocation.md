---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5a4d62043aca3e3abcf3108e1cd7e2d9b63e4672e58086d1f571911f87781ca1
title: Enable Payment Allocation Process for Employees
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/es_enable_direct_deposit_payment_allocation.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.es_enable_direct_deposit_payment_allocation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1b13087af6de4c3b04fc5fdd1da58be290ee75d71f98f43cc07a694327a6ee27
description: Your employees can use the service process or Agentforce in Employee Portal to create and manage multiple direct deposit accounts, and split their salary between the accounts.
products:
  - Service Cloud
release: "264"
---
# Enable Payment Allocation Process for Employees

Your employees can use the service process or Agentforce in Employee Portal to create and manage multiple direct deposit accounts, and split their salary between the accounts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d107862e55">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d107862e55 ">To enable integration with Workday:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d107862e55 ">
              <p>Salesforce Administrator profile with SvcCloudEmpHubHrAddOn license</p>
              <p>AND</p>
              <p style="margin-bottom:0;">MuleSoft Administrator profile</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Integrations, and then select **Integrations**.
2. Expand MuleSoft, and then select **MuleSoft Direct**.
3. On the Integrations Setup page, in the Available Assets area, [enable the Payment Allocation integration app](https://help.salesforce.com/s/articleView?id=ind.enable_integration_assets.htm&type=5&language=en_US).