---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1b81cad5012a326f982e598f158b9362822a56e75754f09b95165d3419699d68
title: Configure Employee Authorization for Coexist
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_coexist_configure_employee_authorization.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_coexist_configure_employee_authorization.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 33f7ae8bd95e09339cb6e0aa67a631ff65bf4183c0e2c7c0767acf7d70f6a482
description: As a Salesforce admin, configure the employee portal and authorization action so that employees can authorize ServiceNow access from a conversation with the ServiceNow IT Assistance Agent.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Configure Employee Authorization for Coexist

As a Salesforce admin, configure the employee portal and authorization action so that employees can authorize ServiceNow access from a conversation with the ServiceNow IT Assistance Agent.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d105283e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d105283e57 ">To create and customize an Experience Builder site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d105283e57 ">Create and Setup Experiences</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d105283e57 ">To add or edit trusted URLs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d105283e57 ">
              <p>Customize Application</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Modify All Data</p>
            </td>

          </tr>
        </tbody>
      </table>

Create the ServiceNow IT Assistance Agent and configure the per-user credential before configuring employee authorization. Follow the steps in [Set Up the ServiceNow IT Assistance Agent](https://help.salesforce.com/s/articleView?id=service.it_srvcs_coexist_setup_servicenow_agent.htm&release=264.0.0&type=5 "From Salesforce Go, set up Coexist with ServiceNow to connect ServiceNow, create and activate the ServiceNow IT Assistance Agent, and select service catalog templates to fulfill in Salesforce instead of ServiceNow.") and [Configure the Per-User ServiceNow Connection](https://help.salesforce.com/s/articleView?id=service.it_srvcs_coexist_configure_per_user_servicenow_connection.htm&release=264.0.0&type=5 "As a Salesforce admin, create a per-user ServiceNow credential, grant employees access to it, and create the connection that Coexist with ServiceNow uses.").

Employees who need to authorize ServiceNow access follow a link from the agent to a browser-based page hosted by the employee portal. After authorizing access, they return to their conversation in Slack or Microsoft Teams.

1. If you don't have an employee portal, follow the steps in [Create and Publish an Employee Services Portal Site](https://help.salesforce.com/s/articleView?id=service.it_srvcs_portal_creation.htm&release=264.0.0&type=5 "Build and customize the Experience Cloud site that hosts the Employee Services portal. Choose from the Agentforce Employee Center template or the Agentic Center template for IT Services. These templates provide preconfigured pages and components for IT Services to help you set up your site.").
2. In Experience Builder, select the navigation menu and click **Edit Default Navigation**.
3. Add an **Authorization** item with **Type** set to **Site Page** and **Page** set to **Flow Detail**.
4. For **URL**, enter `/flow/svc_es__UserAuthStatusTile`.
5. Configure the authorization flow and action with the external credential name, principal name, and employee portal site URL.
6. Publish the portal.
7. If the agent's response shows URL\_Redacted instead of the authorization link, add the employee portal's domain URL as a trusted URL.
    1. From Setup, enter All Sites in the Quick Find box, select **All Sites**, and find the employee portal in the list.
    2. From the site's **URL**, copy the `https://` prefix and hostname.
        
        For example, if the site URL is `https://example.my.site.com/employees`, use `https://example.my.site.com`.
    3. Add this URL by following the steps in [Manage Trusted URLs](https://help.salesforce.com/s/articleView?id=xcloud.security_trusted_urls_manage.htm&type=5&language=en_US).

Test employee authorization by following the steps in [Authorize Salesforce to Access ServiceNow](https://help.salesforce.com/s/articleView?id=service.it_srvcs_coexist_authorize_salesforce_servicenow.htm&release=264.0.0&type=5 "Authorize Salesforce to use your ServiceNow credentials so that the ServiceNow IT Assistance Agent can access ServiceNow on your behalf.").