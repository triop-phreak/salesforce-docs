---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b35a53c1c0fa666bbce10f32e74729d84432859068123675bc774ff63ee30549
title: Install and Activate Service Catalog Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_rqst_mgmt_sci_install.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_install.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: da06833521db61a22b5f31b9da1cca3036fa2f3d7549e0e6694ed820c1a0e029
description: Deploy an IT service template from the Unified Catalog to create and activate a service process for your employees. After installation, you can review the intake forms, configure fulfillment flows, and add the process to a catalog visible on the employee portal.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Install and Activate Service Catalog Templates

Deploy an IT service template from the Unified Catalog to create and activate a service process for your employees. After installation, you can review the intake forms, configure fulfillment flows, and add the process to a catalog visible on the employee portal.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d106930e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d106930e71 ">To create and manage third-party connections:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106930e71 ">Manage Integration Connections</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_note.png)

Note The prebuilt intake and fulfillment flows in service catalog templates aren't localized. Flow screen labels appear in English regardless of the user's locale.

1. From the App Launcher, find and select **Unified Catalog**.
2. Click **Templates** to view the list of available items.
3. Search for and select one of the templates for IT services, such as Request New Laptop.
4. Review the template details to understand the scope and automation requirements.
    
    - Overview and Usage Guide: Explains the business case and how employees interact with the request.
    - What’s Included: Lists the preconfigured items for the service process.
    - Process Flow: Visualizes the entire path of the service process from submission to fulfillment.
5. Click **Install**.
    
    The template installs immediately.
6. ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_note.png)
    
    Note Templates rely on specific data mappings between the data model, attributes, and flows. If you modify the data model or customize attributes, you must manually update the downstream intake flows and fulfillment flows to align with the changes. Inconsistent mappings break the request process and prevent records from getting created or updated correctly.
    
    On the service process page, review and customize the prebuilt components.
    
    - Data Model: Review the target data model used to store request data.
    - Attributes: Add, modify, or delete the specific data points captured during the process.
    - Intake and Fulfillment Flows: Open the flows in Flow Builder to review or modify the conversational logic, add validation rules, or change fulfillment steps.
7. Intake or fulfillment flows that require a third-party connection have errors until you configure the connections.
    1. Click **Open Editor** on the intake or fulfillment flow tab.
        
        The flow opens in the Flow Builder.
    2. Select the action element for the connector to configure the connector.
        
        For example, in the Fulfill Modify Virtual Machine Request Fulfillment flow for the Modify Virtual Machine template, select the Update Virtual Machine action.
    3. [Create a new connection](https://help.salesforce.com/s/articleView?id=platform.automate_ala_connections_create_connection.htm&type=5&language=en_US) or select an existing connection.
    4. In Set Input Values for the Selected Action, complete any required fields for the selected connector action.
        
        For example, for the Virtual Machines Update action for Microsoft Azure connector, you must enter Subscription ID and Resource Group Name.
    5. Repeat the steps for each connector action element in the flow.
    6. Save, test, debug, and activate the flow.
8. When you're satisfied with the complete service process configuration, click **Activate**.

After activation, the service process is functional but not yet visible to users. To make it available to employees, add the service process to a catalog and [make sure the catalog is associated with your employee portal.](https://help.salesforce.com/s/articleView?id=service.it_srvcs_portal_catalog.htm&type=5&language=en_US)

To allow the IT Service Employee agent to assist users with service catalog items, [add agent topics for catalog items](https://help.salesforce.com/s/articleView?id=service.it_srvcs_agentforce_setup_emplye_agent.htm&release=264.0.0&type=5 "Create and configure the IT Service Employee agent to help employees troubleshoot IT issues, submit service requests, create incidents, and track tickets. The agent configuration includes enabling the agent template, and mapping catalog items to specific subagents for predictable responses.").