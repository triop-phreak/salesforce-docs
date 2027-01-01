---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8378eedaace646a48632d20fa3d4337414d29071ed205d10667ea364161fe830
title: Update the Address Update OmniScript
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_service_process_address_update_update_omniscript.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_service_process_address_update_update_omniscript.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0e03892b69beea3c69b5f7a2c9da7017f4c1726299f8278eee021ec2e850c4ad
description: Update the name of the Service Process in the cloned version of the FSCAddressUpdate/CreateRequest OmniScript to your Service Process Definition API Name.
products:
  - Financial Services
release: "264"
---
# Update the Address Update OmniScript

Update the name of the Service Process in the cloned version of the FSCAddressUpdate/CreateRequest OmniScript to your Service Process Definition API Name.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d296543e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d296543e69 ">To set up Address Update service process:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d296543e69 ">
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
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d296543e69 ">To use Address Update service process:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d296543e69 ">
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

- Enable the OmniStudio Metadata setting. For more information, see [Enable OmniStudio Metadata API Support](https://help.salesforce.com/s/articleView?id=xcloud.os_enable_omnistudio_metadata_api_support.htm&type=5&language=en_US).
- Disable the OmniStudio Managed Package Runtime setting. For more information, see [Disable Managed Package Runtime](https://help.salesforce.com/s/articleView?id=xcloud.os_enable_standard_omnistudio_runtime.htm&type=5&language=en_US).

1. From the App Launcher, find and select **OmniStudio**.
2. In the OmniStudio app, from the navigation bar, select **OmniScripts**.
3. Select **FSCAddressUpdate/CreateRequest** OmniScript.
4. Click **Deactivate**.
    
    You can make changes only when an OmniScript is deactivated.
5. Click **CallConnectAPI - Integration Procedures Action**.
    1. In the pane, expand **Remote Properties**.
    2. In Extra Payload, update the svcCatalogItemDefApiName value to your Service Process Definition API Name from the Create an Address Update Service Process.
        
        ![Update address update omniscript](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/service_process_address_update/fsc_service_process_address_update_omniscript_processname.png)
6. Click **GetAllDocuemntTypesIP Integration Procedure Action**.
    1. In the pane, expand **Remote Properties**.
    2. In Extra Payload, update the ProcessName value to your Service Process Definition API Name from the Create an Address Update Service Process.
        
        ![Update address update omniscript](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/service_process_address_update/fsc_service_process_address_update_omniscript_name.png)
7. To save your changes, click **Activate Version**.