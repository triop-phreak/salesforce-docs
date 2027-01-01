---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 389ec8580bcff6b77ea0f8b5c9383096f0b6e304dd69d357b9f7ad88a4998809
title: Enable Expense Management App for Employees
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/es_enable_expense_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.es_enable_expense_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6c04940c373d013dadb04485e8f93ed825e8ec22a02f3e0c1bd2619b12e0b560
description: To help your employees submit expense reports directly in Employee Portal by using the service process or Agentforce, enable the Workday Expense Management MuleSoft integration app in the org.
products:
  - Service Cloud
release: "264"
---
# Enable Expense Management App for Employees

To help your employees submit expense reports directly in Employee Portal by using the service process or Agentforce, enable the Workday Expense Management MuleSoft integration app in the org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d58672e55">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d58672e55 ">To enable integration with Workday:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d58672e55 ">
              <p>Salesforce Administrator profile with SvcCloudEmpHubHrAddOn license</p>
              <p>AND</p>
              <p style="margin-bottom:0;">MuleSoft Administrator profile</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Integrations, and then select **Integrations**.
2. Expand MuleSoft, and then select **MuleSoft Direct**.
3. On the Integrations Setup page, in the Available Assets section, [enable the Workday Expense Management integration app](https://help.salesforce.com/s/articleView?id=ind.enable_integration_assets.htm&type=5&language=en_US).