---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e280ae55da8ab53574b8244dfebaef3ff9115e19e22c1f3467017e34419bd0e1
title: Update the Fee Reversal Salesforce Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_service_process_fee_reversal_update_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_service_process_fee_reversal_update_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f68e7d3c603b71d8bf478803908f3e78c5a5267361110606324bbb8e03f3c66f
description: To connect the SvcCatalogItemDefinitionID field to your Fee Reversal service process, update the start element in the cloned Fee Reversal Salesforce Flow. When a case is created, a Service Catalog Request is created. Adding your Fee Reversal service process API name triggers the flow only for fee reversal based on the Service Catalog Requests.
products:
  - Financial Services
release: "264"
---
# Update the Fee Reversal Salesforce Flow

To connect the SvcCatalogItemDefinitionID field to your Fee Reversal service process, update the start element in the cloned Fee Reversal Salesforce Flow. When a case is created, a Service Catalog Request is created. Adding your Fee Reversal service process API name triggers the flow only for fee reversal based on the Service Catalog Requests.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d343493e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d343493e38 ">To set up Fee Reversal service process:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d343493e38 ">
              <p>Industries Service Process, Industry Service Excellence, and OmniStudio</p>
              <p>Case
                and Service Catalog Request objects Read, Create, Edit, Delete, View All
                Records</p>
              <p>AND</p>
              <p>Financial Services Cloud
                Extension</p>
              <p>OR</p>
              <p>Financial Services Cloud Basic</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Financial
                Services Cloud Standard</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d343493e38 ">To use Fee Reversal service process:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d343493e38 ">
              <p>Industries Service Process, Industry Service Excellence, and OmniStudio</p>
              <p>Case, and
                Service Catalog Request Items objects: Read, Create, Edit, Delete</p>
              <p>AND</p>
              <p>Financial
                Services Cloud Extension</p>
              <p>OR</p>
              <p>Financial Services Cloud
                Basic</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Financial Services Cloud Standard</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note Configure your OmniStudio permissions for users.

1. In Setup, in the Quick Find box, enter Flow, and then click **Flow**.
2. Click the cloned Fee Reversal flow orchestration.
3. Click the **Record-Triggered Orchestration** Start element, then click **Edit**.
    1. In Condition Requirements, select **All Conditions Are Met (AND)**.
    2. In Field, select **SvcCatalogItemDefinitionId**.
    3. In Operator, select **Equals**.
    4. In Value, enter the value of your Service Process Definition ID from the Create a Fee Reversal Service Process topic.
        
        ![Update flow start element](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/service_process_fee_reversal/fsc_service_process_fee_reversal_update_flow_field.png)
4. Save and activate the Fee Reversal Flow Orchestration.