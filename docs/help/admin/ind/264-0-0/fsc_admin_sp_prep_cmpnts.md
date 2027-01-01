---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 175ac7cdb71a5cbda5aa41f3c1b9cb8bc974c59f4605564af62ed0986aa141d5
title: Prepare the Components Required for Your Service Process Setup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_sp_prep_cmpnts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_prep_cmpnts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4e6a1159734ac93a8e81b7e3e1b8ce8bc34ae68650b2b94108df568aa6f649b1
description: Clone the specific Omniscripts and flow orchestrators before you install the service process template. The installation process links to these components by their API names.
products:
  - Financial Services
release: "264"
---
# Prepare the Components Required for Your Service Process Setup

Clone the specific Omniscripts and flow orchestrators before you install the service process template. The installation process links to these components by their API names.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <span>Financial Services Cloud</span> and Unified Catalog.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d312758e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d312758e75 ">To prepare the components:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d312758e75 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

If the components don’t exist, or if their names don’t match with the required API names, the installation results in an error.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note Keep the [Financial Service Processes Artifacts and Components](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_unified_ctlg_artfts_cmpnts.htm&release=264.0.0&type=5 "Learn about the artifacts and components required for setting up banking, wealth management, and insurance service processes. Know the exact API names for Omniscripts, flow orchestrators, and integration definitions necessary for installing the prebuilt service process templates in the Unified Catalog.") open in a separate tab. Copy and paste the exact API names required for your service process.

1. Identify the template for the service process that you want to set up.
    1. From the App Launcher, enter **Unified Catalog**, and then select **Unified Catalog**.
    2. Select **Templates**.
    3. Select the financial service process template. For example, Notify Travel Plans.
        
        Review the What’s Included section to see the components the service process uses. Review the Usage Guide section to understand what’s needed to install the service process template. Review the Process Flow section to understand how to open and capture a service process request. Review the Scope and Use Cases section to know the scope and the use cases for the service process.
2. Clone the intake Omniscript for the service process.
    
    1. From the App Launcher, find and select **Omniscripts**.
        
        Wait a few moments for the Omniscripts list view to appear.
    2. Select the Omniscript for the service process that you want to deploy.
    3. To create a version, click **New Version**.
    4. To activate the new version of the service process, click **Activate Version**.
    
    Make sure that the Omniscript's API name matches the name mentioned in the [Financial Service Processes Artifacts and Components](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_unified_ctlg_artfts_cmpnts.htm&release=264.0.0&type=5 "Learn about the artifacts and components required for setting up banking, wealth management, and insurance service processes. Know the exact API names for Omniscripts, flow orchestrators, and integration definitions necessary for installing the prebuilt service process templates in the Unified Catalog."). If you use a different API name, the installation results in an error.
3. Clone the fulfillment flow orchestrator for the service process.
    1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
    2. Click **New Flow**.
    3. In the search box, enter the name of the flow orchestrator’s template for the service process, and then select the template. For example, to find the flow orchestrator template for the Notify Travel Plans service process, search for Process Notify Travel Plans.
    4. Click **Save**.
    5. For the Orchestration API Name, enter the API name as mentioned in the [Financial Service Processes Artifacts and Components](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_unified_ctlg_artfts_cmpnts.htm&release=264.0.0&type=5 "Learn about the artifacts and components required for setting up banking, wealth management, and insurance service processes. Know the exact API names for Omniscripts, flow orchestrators, and integration definitions necessary for installing the prebuilt service process templates in the Unified Catalog.") for the service process.
    6. Save your changes.
4. Create integration definitions for the service process.
    
    The financial service processes use integration definitions that call the Connect API to submit a service process request.
    
    1. From Setup, in the Quick Find box, enter Integration Definitions, and then select **Integration Definitions**.
    2. Click **\+ New**.
    3. Select **Apex Defined** as the type.
    4. Enter the name and the developer name for the integration definition. Make sure that the developer name matches the name mentioned in [Financial Service Processes Artifacts and Components](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_unified_ctlg_artfts_cmpnts.htm&release=264.0.0&type=5 "Learn about the artifacts and components required for setting up banking, wealth management, and insurance service processes. Know the exact API names for Omniscripts, flow orchestrators, and integration definitions necessary for installing the prebuilt service process templates in the Unified Catalog.") for the service process.
    5. Click **Next**.
    6. Find and select the Apex class for the service process mentioned in [Financial Service Processes Artifacts and Components](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_unified_ctlg_artfts_cmpnts.htm&release=264.0.0&type=5 "Learn about the artifacts and components required for setting up banking, wealth management, and insurance service processes. Know the exact API names for Omniscripts, flow orchestrators, and integration definitions necessary for installing the prebuilt service process templates in the Unified Catalog.").
        
        The Attribute Name and Attribute Value fields are automatically populated. Confirm if the Attribute Values for the Named Credential Attributes match the values mentioned in [Financial Service Processes Artifacts and Components](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_unified_ctlg_artfts_cmpnts.htm&release=264.0.0&type=5 "Learn about the artifacts and components required for setting up banking, wealth management, and insurance service processes. Know the exact API names for Omniscripts, flow orchestrators, and integration definitions necessary for installing the prebuilt service process templates in the Unified Catalog.") for the service process.
    7. Save and activate the integration definition.