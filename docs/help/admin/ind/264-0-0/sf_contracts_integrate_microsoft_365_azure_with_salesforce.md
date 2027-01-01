---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8f3af12927c99ac3d9e5f1bdf997535c06362b894eb7efdec2616a05d0ae483a
title: Integrate Microsoft 365 and Azure with Salesforce Contracts Manually
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_integrate_microsoft_365_azure_with_salesforce.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_integrate_microsoft_365_azure_with_salesforce.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8305b2878ff98dbadb08c4e7c7d838181b6babb4a09a88357eb06a4c753a5905
description: Use the Salesforce Contracts Connector for Word add-in to design and maintain document templates, and create and edit contract documents using Word in Microsoft 365.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Integrate Microsoft 365 and Azure with Salesforce Contracts Manually

Use the Salesforce Contracts Connector for Word add-in to design and maintain document templates, and create and edit contract documents using Word in Microsoft 365.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_important.png)

Important If you are a new customer, Salesforce recommends using guided setup to integrate Microsoft 365 and Azure, see [Set Up Microsoft 365 and Azure Integration Using Guided Setup](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_set_up_microsoft_365_and_azure_integration_using_guided_setup.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_note.png)

Note If you’re an existing customer who set up the integration with admin privileges, you can update to use minimum privileges for setup, see [Update Microsoft App Registration to Use Minimum-Privilege Permissions](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_ms365_minimum_pri_existing_customers.htm&release=264.0.0&type=5 "If you previously set up the Microsoft Add-in by using advanced permissions such as Files.ReadWrite.All and User.ReadWrite.All, you can update your app registration to use Sites.Selected, User.Read, and User.ReadBasic.All. This reduces security risks, limits access to specific SharePoint sites, and supports simplified access management without impacting document generation.").

## Prerequisites

- Access to log in to [Azure](https://portal.azure.com/#home).
- An active Microsoft Azure account.
- An Office 365 license, such as E1 or Microsoft 365 Business Premium, assigned to your users.
- Assign [Personas and Permission Set Licenses for Salesforce Contracts](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_permission_set_licenses_for_salesforce_contracts_.htm&release=264.0.0&type=5 "Permission set licenses give users incremental access to features that aren't included in their user licenses. Users can be assigned any number of permission set licenses. Personas define what different types of users can do in Salesforce Contracts. Each persona is mapped to specific responsibilities and permission sets that determine the level of access a user has.")
- Ensure that the user that authenticates the named credential after creating a named credential is the same user who creates the Microsoft Azure app and has User Administrator permissions in Azure.

1. **[Configure a Microsoft Azure App for Salesforce Contracts](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_a_microsoft_azure_app.htm&release=264.0.0&type=5)**  
    Configure a Microsoft Azure app to establish a connection between Salesforce Contracts and Microsoft 365. To connect Microsoft 365 with other Salesforce products, refer to the Salesforce documentation for that product.
2. **[Configure an Auth Provider for Salesforce Contracts Microsoft Integration](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_configure_an_auth_provider_for_microsoft_app.htm&release=264.0.0&type=5)**  
    Add an Auth Provider credential to establish a secure connection between Salesforce Contracts and Microsoft 365.
3. **[Create a Named Credential for Salesforce Contracts Connector for Word Add-in Manually](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_a_named_credential_for_sf_connector_for_word_add-in_app.htm&release=264.0.0&type=5)**  
    Create a named credential to connect Salesforce Contracts to External Document Storage. The authenticating user is required to be the same user who created the Microsoft Azure app and to have User Administrator permissions in Azure.
4. **[Create a SharePoint Site for Salesforce Contracts](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_a_site.htm&release=264.0.0&type=5)**  
    Create a site in SharePoint to store Salesforce Contracts document templates and contract documents.
5. **[Configure External Document Storage for Contracts Manually](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_configure_external_document_storage_for_contracts.htm&release=264.0.0&type=5)**  
    Set up a shared drive for temporarily storing documents for online editing using Microsoft 365.
6. **[Configure External Document Storage for Document Templates Manually](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_configure_external_document_storage_for_document_templates.htm&release=264.0.0&type=5)**  
    To store document template files in a single location, specify the Microsoft OneDrive location in External Document Storage Configuration.
7. **[Deploy Salesforce Contracts Connector for Word Add-In App to Users Manually](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_deploy_salesforce_contracts_connector_for_word_add-in_app_to_users.htm&release=264.0.0&type=5)**  
    Through a centralized deployment, Salesforce Admins can deploy and assign the app to all or specific users. Users can then insert the add-in into their Microsoft 365 Word.
8. **[Update Microsoft App Registration to Use Minimum-Privilege Permissions](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_ms365_minimum_pri_existing_customers.htm&release=264.0.0&type=5)**  
    If you previously set up the Microsoft Add-in by using advanced permissions such as Files.ReadWrite.All and User.ReadWrite.All, you can update your app registration to use Sites.Selected, User.Read, and User.ReadBasic.All. This reduces security risks, limits access to specific SharePoint sites, and supports simplified access management without impacting document generation.