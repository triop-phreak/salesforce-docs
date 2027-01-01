---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0a5b91c5bc10fc294d5827a789a42abed34a6bf7836437ecf65460e9ec9fca09
title: Manage Your MuleSoft Anypoint Platform Connections
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/mulesoft_manage_your_anypoint_platform_connection.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.mulesoft_manage_your_anypoint_platform_connection.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c59226038032a4b24a5c6857566091de25b537d836dfc991bfc744cfa230d6fd
description: Enable cross-platform features between Salesforce and Anypoint Platform by establishing a tenant relationship.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Manage Your MuleSoft Anypoint Platform Connections

Enable cross-platform features between Salesforce and Anypoint Platform by establishing a tenant relationship.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Contact Manager</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d90645e79">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d90645e79 ">To connect your Salesforce org and the Anypoint Platform organization:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d90645e79 ">
              <p>Salesforce Admin permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Anypoint Platform organization key from the organization's administrator</p>
            </td>

          </tr>
        </tbody>
      </table>

Establishing a tenant relationship between your Salesforce organization and an Anypoint Platform organization enables Anypoint Platform admins to:

- Enable the capability for API Catalog for Salesforce to sync MuleSoft APIs and MCP servers from Anypoint Platform. After syncing, Salesforce admins can use API Catalog to activate invocable and agent actions for MuleSoft APIs. They can also add tools they allow MuleSoft MCP servers to use in Agentforce.
- Enable the capability for Salesforce admins to discover and deploy prebuilt MuleSoft Direct integrations.
- Enhance Anypoint Code Builder and Intelligent Document Processing (IDP) developer experiences with Einstein.

After you set up the tenant relationship, you can enable and disable your organization’s features for Anypoint Platform users. You can also remove connections to the Anypoint Platform organization. Here are the ways to establish a tenant relationship.

- A Salesforce org is provisioned with the tenant relationship with an Anypoint Platform organization already established. In this case, the Anypoint Platform organization administrator must enable the connection in Anypoint Platform.
- The Anypoint Platform organization administrator initiates the tenant relationship in Anypoint Platform and the Salesforce org administrator completes the setup in the Salesforce org.

As a Salesforce administrator, you provide the Salesforce org tenant key to the Anypoint Platform administrator so that they can start the connection configuration process. After they initiate the connection process, you complete the connection configuration between your Salesforce org and the Anypoint Platform organization. You must have the Anypoint Platform organization key to complete the connection.

1. From Setup, in the Quick Find box, enter MuleSoft, and then select **MuleSoft**.
2. Select **Anypoint Platform Setup**.
3. In **Your connected Anypoint Platform Organization**, click **View Connection Info**.
4. Give your Salesforce org tenant key to your Anypoint Platform administrator and get the Anypoint Platform organization ID. Each of you complete the steps to enter this information in the respective organizations you're connecting. Complete these steps.
    1. To get your Salesforce org tenant key for the connection, in **Connection to MuleSoft Anypoint Platform**, copy the tenant key and give it to your Anypoint Platform administrator. For information on how Anypoint Platform administrators initiate the connection, see [MuleSoft Documentation: **Connecting a Trusted Salesforce Organization to Anypoint Platform**](https://docs.mulesoft.com/access-management/connecting-salesforce-orgs).
    2. To complete the connection after the Anypoint Platform administrator initiates it, in **Connection to MuleSoft Anypoint Platform**, enter the Anypoint Platform organization key that the Anypoint Platform administrator gives you.
5. Click **Connect**.
    
    The **Connection to MuleSoft Anypoint Platform** page shows the connected Anypoint Platform organization details, including the enablement status of the capabilities associated with the connected Salesforce organization.

- **[Manage Capabilities for MuleSoft in Salesforce](https://help.salesforce.com/s/articleView?id=platform.mulesoft_manage_capabilities_for_a_connected_org.htm&release=264.0.0&type=5)**  
    After you establish a trusted connection between your Anypoint Platform and Salesforce organizations, you can enable and disable MuleSoft capabilities supported in the Salesforce organization.
- **[Remove a Connection Between Salesforce and Anypoint Platform](https://help.salesforce.com/s/articleView?id=platform.mulesoft_remove_connection_between_salesforce_and_anypoint.htm&release=264.0.0&type=5)**  
    Removing a connection revokes Anypoint Platform capabilities associated with your Salesforce org.