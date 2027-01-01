---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cab59c6efa6b0692f88bd4cf25761d2ba1b1905eabeda14a74ceebcc6bb6d05f
title: Update the Address Update Salesforce Flow for Service Catalog Requests
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_service_process_address_update_update_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_service_process_address_update_update_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cef7e27f24c45fea3fe46b9a8c5c46a8a31d223d4ea5b1349ee22d954f2a9e85
description: To trigger the Address Update Salesforce flow only for updates in response to Service Catalog Requests, connect the SvcCatalogItemDefinitionID field to your Address Update service process. Update the Start element in the cloned Address Update Salesforce flow and add your Address Update service process API name. When a case is created, a Service Catalog Request is created.
products:
  - Financial Services
release: "264"
---
# Update the Address Update Salesforce Flow for Service Catalog Requests

To trigger the Address Update Salesforce flow only for updates in response to Service Catalog Requests, connect the SvcCatalogItemDefinitionID field to your Address Update service process. Update the Start element in the cloned Address Update Salesforce flow and add your Address Update service process API name. When a case is created, a Service Catalog Request is created.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d284838e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d284838e69 ">To set up Address Update service process:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d284838e69 ">
              <p>Industries Service Process, Industry Service Excellence, OmniStudio, Document
                Checklist, Business Rules Engine</p>
              <p>Case, Service Catalog Request, and Document
                Checklist Items objects Read, Create, Edit, Delete, View All
                Records</p>
              <p>Decision Matrix, Decision Matrix Columns, Decision Matrix Rows,
                Decision Matrix Versions, Expression Set, Expression Set Object Aliases,
                Expression Set Step Relationships, Expression Set Versions objects Read, Create,
                Edit, Delete, View All Records</p>
              <p>AND</p>
              <p>Financial Services Cloud Extension
                OR FSC Service</p>
              <p>OR</p>
              <p><span>Financial Services Cloud</span>
                Basic</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Financial Services Cloud Standard</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d284838e69 ">To use Address Update service process:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d284838e69 ">
              <p>Industries Service Process, Industry Service Excellence, OmniStudio, Document
                Checklist, and Business Rules Engine</p>
              <p>Case, Service Catalog Request, and Document
                Checklist Items objects: Read, Create, Edit, Delete</p>
              <p>Decision Matrix,
                Decision Matrix Columns, Decision Matrix Rows, Decision Matrix Versions,
                Expression Set, Expression Set Object Aliases, Expression Set Step Relationships,
                Expression Set Versions objects: Read, View All Records</p>
              <p>AND</p>
              <p>Financial
                Services Cloud Extension</p>
              <p>OR</p>
              <p><span>Financial Services Cloud</span>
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
2. Click the cloned Address Update flow orchestration.
3. Click the **Record-Triggered Orchestration** Start element, then click **Edit**.
    1. For Condition Requirements, select **All Conditions Are Met (AND)**.
    2. For Field, select **SvcCatalogItemDefinitionId**.
    3. For Operator, select **Equals**.
    4. For Value, enter the value of your Service Process Definition ID from the Create an Address Update Service Process topic.
        
        ![Update the start element conditions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/service_process_address_update/fsc_service_process_address_update_flow_update.png)
4. Save and activate the Address Update Flow Orchestration.