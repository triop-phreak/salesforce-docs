---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eb965098481d70cda45ca562dfabf9418565360d989a423a25dbef5d401743ac
title: Manual Integration of Microsoft 365 Azure with Salesforce Through Minimum Privilege Setup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_ms365_minimum_pri_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_ms365_minimum_pri_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5c512e36e1337af7a17e5cc150348e31e18e7fdecbb31d7c8766049944e0e751
description: Use the Salesforce Contracts Connector for Word add-in to design templates and edit contract documents in Microsoft 365 Word. With manual integration, you control access to specific files or sites, avoiding Global Admin roles and broad write permissions. This approach strengthens security, reduces compliance overhead, and speeds IT approvals.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Manual Integration of Microsoft 365 Azure with Salesforce Through Minimum Privilege Setup

Use the Salesforce Contracts Connector for Word add-in to design templates and edit contract documents in Microsoft 365 Word. With manual integration, you control access to specific files or sites, avoiding Global Admin roles and broad write permissions. This approach strengthens security, reduces compliance overhead, and speeds IT approvals.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_note.png)

Note You can use guided setup to integrate Microsoft 365 and Azure. See [Set Up Microsoft 365 and Azure Integration Using Guided Setup](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_set_up_microsoft_365_and_azure_integration_using_guided_setup.htm&type=5&language=en_US).

## Before you begin

Review the prerequisites for Integrating Microsoft 365 and Azure with Salesforce Contracts. The prerequisites cover the Microsoft Azure account and Office 365 license requirements for Azure, and the requirements to use the Microsoft Add-in. See [Ways to Set Up Microsoft 365 and Azure Integration with Salesforce](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_integration_ms365_overview.htm&type=5&language=en_US).

- **[Configure a Microsoft Azure App Manually Through Minimum Privilege Setup](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_ms365_minimum_pri_azure_app.htm&release=264.0.0&type=5)**  
    Configure a Microsoft Azure app to establish a connection between Salesforce and Microsoft.
- **[Configure an Auth Provider for Microsoft App Manually Through Minimum Privilege Setup](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_ms365_minimum_pri_auth_provider.htm&release=264.0.0&type=5)**  
    Add an Auth. Provider credential to establish a secure connection between Salesforce and Microsoft.
- **[Create a Named Credential for Salesforce Contracts Connector for Word Add-in Manually Through Minimum Privilege Setup](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_ms365_minimum_pri_named_credential.htm&release=264.0.0&type=5)**  
    Use a Named Credential with External Document Storage Configuration to ensure all generated contract documents and templates are stored in a single, centralized Microsoft OneDrive location without requiring elevated privileges. Only an Office 365 license needs to be assigned to the integration user.
- **[Create a SharePoint Site Manually Through Minimum Privilege Setup](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_ms365_minimum_pri_sharepoint.htm&release=264.0.0&type=5)**  
    Create a SharePoint site to store document templates and contract documents. When you create a SharePoint site, use the same user details that you used for creating the Azure app. To use an existing site, make sure you’re following it in SharePoint so it appears in the site list.
- **[Configure External Document Storage for Document Templates Manually Through Minimum Privilege Setup](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_ms365_minimum_pri_external_doc_storage.htm&release=264.0.0&type=5)**  
    To store document template files in a single location, specify the Microsoft OneDrive location in External Document Storage Configuration.
- **[Configure External Document Storage for Contracts Manually Through Minimum Privilege Setup](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_ms365_minimum_pri_external_storage_contracts.htm&release=264.0.0&type=5)**  
    Set up a shared drive for temporarily storing documents for online editing by using Microsoft 365.
- **[Deploy and Configure the Microsoft 365 Word Add-In for Salesforce Contracts](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_ms365_minimum_pri_deploy_addin.htm&release=264.0.0&type=5)**  
    Salesforce admins can centrally deploy the Contracts Connector for Word to all or selected users. After it's deployed, users can access and start using the add-in in Microsoft 365 Word.