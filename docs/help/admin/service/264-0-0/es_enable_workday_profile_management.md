---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cbdea8ac16c3bcca1d53e0212c6dc2e021fe64bd93025f25b1ca831feb4b437f
title: Enable Profile Management for Employees
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/es_enable_workday_profile_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.es_enable_workday_profile_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: caf36f54fa24780e1eccaefd8c99504b55c07da8c6af9114ffdcb5649e98d009
description: To help employees update their profile details, such as name and contact information directly from Employee Portal by using the Agentforce or service process, enable the Employee Profile Update integration app in the org. The changes automatically syncs with Workday.
products:
  - Service Cloud
release: "264"
---
# Enable Profile Management for Employees

To help employees update their profile details, such as name and contact information directly from Employee Portal by using the Agentforce or service process, enable the Employee Profile Update integration app in the org. The changes automatically syncs with Workday.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d66641e55">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d66641e55 ">To enable integration with Workday:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d66641e55 ">
              <p>Salesforce Administrator profile with SvcCloudEmpHubHrAddOn license</p>
              <p>AND</p>
              <p style="margin-bottom:0;">MuleSoft Administrator profile</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Integrations, and then select **Integrations**.
2. Expand MuleSoft, and then select **MuleSoft Direct**.
3. On the Integrations Setup page, in the Available Assets section, [enable Employee Profile Update](https://help.salesforce.com/s/articleView?id=ind.enable_integration_assets.htm&type=5&language=en_US).