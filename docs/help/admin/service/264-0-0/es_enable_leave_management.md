---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2525960a4492e6939c8639582cc72386836783fadbd2b68d920225d3dc183c50
title: Enable Leave Management for Employees
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/es_enable_leave_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.es_enable_leave_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 39a6c61971c80c59c42cf2c81edc2fbbc7bba9555279b6ef261991fc96f28551
description: To help your employees submit leave requests and track leave balances directly in Employee Portal by using Agentforce or the service processes, enable the Absence Manager integration app in the org.
products:
  - Service Cloud
release: "264"
---
# Enable Leave Management for Employees

To help your employees submit leave requests and track leave balances directly in Employee Portal by using Agentforce or the service processes, enable the Absence Manager integration app in the org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d184488e55">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d184488e55 ">To enable integration with Workday:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d184488e55 ">
              <p>Salesforce Administrator profile with SvcCloudEmpHubHrAddOn license</p>
              <p>AND</p>
              <p style="margin-bottom:0;">MuleSoft Administrator profile</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Integrations, and then select **Integrations**.
2. Expand MuleSoft, and then select **MuleSoft Direct**.
3. On the Integrations Setup page, in the Available Assets section, [enable the Absence Manager integration app](https://help.salesforce.com/s/articleView?id=ind.enable_integration_assets.htm&type=5&language=en_US).