---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ecce5bc8b0b056b6cba2363d078b4866116c2fce5efba5259ebe420d0cf54163
title: Set Up Microsoft 365 and Azure Integration Using Guided Setup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_set_up_microsoft_365_and_azure_integration_using_guided_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_set_up_microsoft_365_and_azure_integration_using_guided_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f4500dee58fe3b9658463c76166234ffe1e58a6c2cff330efb34490f068c1fac
description: Use the guided setup to integrate Microsoft 365 and Azure with Salesforce Contracts for document storage, online editing, and sharing. Pause and resume the setup at any time without losing saved configurations.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Set Up Microsoft 365 and Azure Integration Using Guided Setup

Use the guided setup to integrate Microsoft 365 and Azure with Salesforce Contracts for document storage, online editing, and sharing. Pause and resume the setup at any time without losing saved configurations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Performance</strong> editions.</td></tr></tbody></table>

The Guided Setup is designed to simplify the earlier manual process for Microsoft integration. Many steps that previously had to be done manually are now automated or reduced. Keep in mind that some backend details have changed, for example, the Guided Setup uses Managed Named Credentials instead of the Legacy Named Credentials used in the manual setup.

## Before you begin

Review the prerequisites for Integrating Microsoft 365 and Azure with Salesforce Contracts. The prerequisites cover the Microsoft Azure account and Office 365 license requirements for Azure, and the requirements to use the Microsoft Add-in. See [Ways to Set Up Microsoft 365 and Azure Integration with Salesforce](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_integration_ms365_overview.htm&type=5&language=en_US).

- **[Prepare for Microsoft 365 and Azure Integration Using Guided Setup](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_prepare_for_microsoft_365_and_azure_integration.htm&release=264.0.0&type=5)**  
    Before integrating Microsoft 365 and Azure with Salesforce, complete these prerequisites for a smooth setup process.
- **[Configure a Microsoft Azure App and Create a SharePoint Site Using Guided Setup](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_configure_a_microsoft_azure_app_and_create_a_sharepoint_site_site.htm&release=264.0.0&type=5)**  
    Set up a Microsoft Azure app and create a SharePoint site to prepare for integration with Salesforce. This includes generating a client secret, configuring the necessary permissions, and creating a SharePoint site to enable document storage and sharing.
- **[Configure an Auth Provider for Salesforce Contracts Using Guided Setup](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_configure_an_auth_provider.htm&release=264.0.0&type=5)**  
    Set up an Auth Provider in Salesforce to establish a secure connection with Microsoft 365 and Azure. This process includes creating or selecting an auth provider, configuring the callback URL, managing email notificatinos, and testing the connection to ensure successful integration.
- **[Set Up a Named Credential for Salesforce Contracts Using Guided Setup](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_set_up_a_named_credential.htm&release=264.0.0&type=5)**  
    A named credential is used to securely connect Salesforce with Microsoft 365 and Azure. Named credentials store authentication details.
- **[Select a SharePoint Site and Drive Using Guided Setup](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_select_a_sharepoint_site_and_drive.htm&release=264.0.0&type=5)**  
    Select a SharePoint site and drive to securely store and manage contract documents in Salesforce. This step ensures seamless integration with Microsoft SharePoint, enabling document storage, sharing and version control.
- **[Set Up External Document Storage for Salesforce Contracts Using Guided Setup](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_set_up_external_document_storage.htm&release=264.0.0&type=5)**  
    Set up external document storage for Salesforce contract records and templates, which is used for online editing in Microsoft 365. Specify the target object and record type to determine which records use external storage. Doing this ensures proper organization and access to the documents. A target object and record type combination must be unique and can’t be repeated.
- **[Deploy Salesforce Contracts Connector for Microsoft Word Using Guided Setup](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_deploy_salesforce_contracts_connector.htm&release=264.0.0&type=5)**  
    Help users manage contract documents directly in Microsoft Word. You can manually deploy the connector either centrally for all users or for specific users.