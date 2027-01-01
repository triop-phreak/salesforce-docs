---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0fb76d4642189b17de2249ec2386461bb7f42544b2ac05c12e7d0a4cc3fb5184
title: MuleSoft Direct
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mulesoft_direct.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mulesoft_direct.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 20016cbcd339aed5839f6d6a5d1b62fa94aaf1dee5c0956dfa444ec4d516ab13
description: Connect your Salesforce and MuleSoft orgs by using MuleSoft Direct to deploy the integration apps in your org. The integration apps are out-of-the-box templates that include prebuilt transformations that reduce the time and cost to go live.
products:
  - Industry Solutions
  - MuleSoft
release: "264"
---
# MuleSoft Direct

Connect your Salesforce and MuleSoft orgs by using MuleSoft Direct to deploy the integration apps in your org. The integration apps are out-of-the-box templates that include prebuilt transformations that reduce the time and cost to go live.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1113e52">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1113e52 ">To use Integration Solutions with MuleSoft Direct:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1113e52 ">
            <p>Salesforce Administrator</p>
            <p>AND</p>
            <p style="margin-bottom:0;">MuleSoft Administrator</p>
          </td>

        </tr>
      </tbody>
    </table>

MuleSoft integrations are available for:

- Automotive Cloud
- Communications Cloud
- Employee Services
- Energy and Utilities Cloud
- Financial Services Cloud
- Health Cloud
- Life Sciences Cloud
- Loyalty Cloud
- Manufacturing Cloud
- Media Cloud

Deployment Target

The integration apps are deployed on MuleSoft CloudHub 1.0 and CloudHub 2.0. Unlike CloudHub 1.0, CloudHub 2.0 supports 12 global shared regions so that you can deploy your apps faster on a specific shared region. You can access all shared regions if you have a global deployment entitlement. If you don't have a global deployment entitlement, only those regions that are available to your org are shown. When you deploy an integration on a shared space in CloudHub 2.0, hide the parameter values in MuleSoft’s Anypoint Runtime Manager to enhance security and protect confidential information.

CloudHub 2.0 also supports private spaces, which are isolated, secured runtime environments where you can run your MuleSoft integration apps for enhanced data security. Connect your private intranet to your private space to function as a single, private network.

After you deploy the apps in your MuleSoft instance in Salesforce, extend the apps in MuleSoft Anypoint Platform based on your business needs.

- **[Connect Your Salesforce Org to Anypoint Platform](https://help.salesforce.com/s/articleView?id=ind.mulesoft_manage_connections.htm&release=264.0.0&type=5)**  
    To discover and deploy out-of-the-box MuleSoft integrations directly from Salesforce, you must connect your Salesforce org to MuleSoft Anypoint Platform. You can set up MuleSoft Direct using one of these connection methods.
- **[Enable Access to MuleSoft Direct Integrations](https://help.salesforce.com/s/articleView?id=ind.access_integrations.htm&release=264.0.0&type=5)**  
    Before you connect your Salesforce and MuleSoft instances by using MuleSoft Direct, read and accept the terms and conditions of all the clouds that you’re subscribed to. Enable access to multiple clouds at once.
- **[Enable Integrations](https://help.salesforce.com/s/articleView?id=ind.enable_integration_assets.htm&release=264.0.0&type=5)**  
    An integration is a prebuilt app or a configurable example. Integrations simplify the business workflow implementation by allowing external systems to easily integrate with the Salesforce Cloud apps. An integration can depend on several other apps that are necessary to complete a business use case. For example, an integration app that syncs orders between SAP S/4HANA and Salesforce Manufacturing Cloud has a related System API app to connect Salesforce to the SAP S/4HANA system. Enabling an integration configures and deploys an instance of the integration and its dependent apps in your MuleSoft instance. Enable an integration multiple times to create multiple instances of the same integration.
- **[Re-enable a Failed Integration Instance](https://help.salesforce.com/s/articleView?id=ind.industry_integration_retry_integration.htm&release=264.0.0&type=5)**  
    Re-enable a failed instance of an integration.
- **[Delete an Integration Instance](https://help.salesforce.com/s/articleView?id=ind.industry_integration_delete_integration.htm&release=264.0.0&type=5)**  
    Remove an integration instance that you no longer need from your Salesforce org and MuleSoft Runtime Manager.
- **[Update Integrations to the Latest Version](https://help.salesforce.com/s/articleView?id=ind.update_integration_app_version.htm&release=264.0.0&type=5)**  
    Enable integrations access to multiple Industry Clouds that you are subscribed to, without resetting the MuleSoft instance connection.
- **[Customize Integrations for Enhanced Functionality](https://help.salesforce.com/s/articleView?id=ind.customize_integration_assets.htm&release=264.0.0&type=5)**  
    Customize the prebuilt MuleSoft Direct integration apps to meet your business needs. Download the assets and its dependent assets in separate Java Archive (JAR) files, and modify them as needed. Then, deploy the updated JAR files on Anypoint Platform by replacing the existing files to apply the changes in your org.
- **[Update Access to Integrations](https://help.salesforce.com/s/articleView?id=ind.industry_integration_update_access_to_integrations.htm&release=264.0.0&type=5)**  
    Enable integrations access to multiple clouds that you are subscribed to, without resetting the MuleSoft instance connection.
- **[Manage Connection](https://help.salesforce.com/s/articleView?id=ind.manage_connection.htm&release=264.0.0&type=5)**  
    View the details of a saved connection, edit a connection to change the authentication settings required to connect to an external system, or delete a connection.
- **[Extend Your Integration App](https://help.salesforce.com/s/articleView?id=ind.extend_your_application.htm&release=264.0.0&type=5)**  
    After deploying an integration app in your MuleSoft instance, you can extend the app in MuleSoft Anypoint Studio to meet your end-to-end business needs.
- **[View Integrations in Private Exchange](https://help.salesforce.com/s/articleView?id=ind.industry_integration_private_exchange.htm&release=264.0.0&type=5)**  
    If you have developed and published your own integrations in your MuleSoft instance, you can view the integrations in Private Exchange.
- **[Reset MuleSoft Instance Connection](https://help.salesforce.com/s/articleView?id=ind.reset_mulesoft_instance_connection.htm&release=264.0.0&type=5)**  
    Resetting the MuleSoft instance connection disconnects the MuleSoft instance from Salesforce, and you’ll no longer be able to view the published integrations in your Salesforce org. After you reset, the deployed integrations are available only in the MuleSoft instance.
- **[Disable Access to MuleSoft Direct Integrations](https://help.salesforce.com/s/articleView?id=ind.disable_access_to_mulesoft_integrations.htm&release=264.0.0&type=5)**  
    Decline the terms and conditions to remove access to MuleSoft Integrations.