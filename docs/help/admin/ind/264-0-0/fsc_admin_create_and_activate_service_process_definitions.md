---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cedfa6fa5f98a6e31dca5f971af7b6e73334b82f70b49b9f3c6bf52c3578cd6e
title: Create and Activate Service Process Definitions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_create_and_activate_service_process_definitions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_create_and_activate_service_process_definitions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d5ebd590af5f0b7a3f2a32152391bd1df7d613ff1d66c071c6ad5df2d501c974
description: Create service process definitions in Service Process Studio for the service processes that you want to configure eligibility rules for. After you create the definitions, the service processes are listed as products in Product Catalog Management so that you can define the eligibility rules to determine how and for whom the service processes are visible.
products:
  - Financial Services
release: "264"
---
# Create and Activate Service Process Definitions

Create service process definitions in Service Process Studio for the service processes that you want to configure eligibility rules for. After you create the definitions, the service processes are listed as products in Product Catalog Management so that you can define the eligibility rules to determine how and for whom the service processes are visible.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the <a href="https://help.salesforce.com/s/articleView?id=ind.fsc_admin_prerequisites_configure_eligibility_rules_user_access_control_service_processes.htm&amp;release=264.0.0&amp;type=5" title="To configure eligibility rules and access control for your service processes, you must first make the service processes available as service process products. You can list service processes as products by syncing service process definitions in Service Process Studio to Product Catalog Management. Before you sync service process definitions, review these considerations.">required licenses</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d164557e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d164557e72 ">To create and activate service process definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d164557e72 ">
              <p>Industry Service Excellence</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Product Catalog Management
                Designer</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin:

- Enable the OmniStudio Metadata setting. See [Enable OmniStudio Metadata API Support](https://help.salesforce.com/s/articleView?id=xcloud.os_enable_omnistudio_metadata_api_support.htm&type=5&language=en_US).
- Disable the OmniStudio Managed Package Runtime setting. See [Disable Managed Package Runtime](https://help.salesforce.com/s/articleView?id=xcloud.os_enable_standard_omnistudio_runtime.htm&type=5&language=en_US).

1. From Setup, in the Quick Find box, enter Service Process Studio, and then select **Service Process Studio**.
2. Click **New Service Process**.
3. Enter Fee Reversal as the service process name.
4. Save your changes.
5. Similarly, create the Temporary Credit Limit Increase, Manage Standing Instructions, and Update Profile service processes.
6. Select each service process that you created and associate it with a request form.
    1. Click **Request Form**, and then click **Add Request Form**.
    2. Select a request form relevant to the service process, click **Add**, and then save the changes.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
        
        Note Ensure that you already created and activated an OmniScript that you plan to use as a request form for your service process so that it’s visible in Service Process Studio for you to select.
7. Activate the service process definitions.
8. Verify if the service processes are listed as products in Product Catalog Management.
    1. From the App Launcher, find and select **Product Catalog Management**.
    2. Click **Products**.
        
        On the All Products list view page, check if the Fee Reversal, Temporary Credit Limit Increase, Manage Standing Instructions, and Update Profile service processes are listed as products.
        
        ![service processess listed as products](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/service_process_eligibility_rules/processes_as_products.png)

#### See Also

- [Create and Activate Service Process Definitions](https://help.salesforce.com/s/articleView?id=ind.spd_create_service_process_definitions.htm&type=5&language=en_US)
- [Request Forms](https://help.salesforce.com/s/articleView?id=ind.spd_request_forms.htm&type=5&language=en_US)