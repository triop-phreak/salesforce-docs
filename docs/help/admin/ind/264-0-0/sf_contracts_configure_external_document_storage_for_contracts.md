---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 38d9b3a8a6d7a688feef9a1a36cd2f4365c7274bcf34332050029616ea9e496a
title: Configure External Document Storage for Contracts Manually
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_configure_external_document_storage_for_contracts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_configure_external_document_storage_for_contracts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: abeb4aec5080ea9905b3c626b06f12c4191e151a3abf94743e362a4043428e30
description: Set up a shared drive for temporarily storing documents for online editing using Microsoft 365.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Configure External Document Storage for Contracts Manually

Set up a shared drive for temporarily storing documents for online editing using Microsoft 365.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_note.png)

Note This step is part of manually integrating [Microsoft 365 Azure with Salesforce](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_integrate_microsoft_365_azure_with_salesforce.htm&type=5&language=en_US). To refer to guided setup, see [Set Up Microsoft 365 and Azure Integration Using Guided Setup](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_set_up_microsoft_365_and_azure_integration_using_guided_setup.htm&type=5&language=en_US).

 
| USER PERMISSIONS NEEDED |   |
| --- | --- |
| To configure external document storage: | System Administrator with Azure Tenant Administrator access |

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Unlimited**, **Professional**, and **Developer** Editions |

1. From Setup, in the Quick Find box, enter External Document, and then select **External Document Storage Configuration**.
2. Click **New**.
3. Select **Contract** as the target object.
4. Select **Contract Lifecycle Management** as the record type.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_note.png)
    
    Note Ensure that each contract record type has a corresponding entry in External Document Storage Configuration for storing the generated contract documents by using Microsoft 365.
5. In **External Document Storage Identifier**, paste the drive ID that you extracted while creating a SharePoint site.
6. For **Document Path**, specify the folder of the folder where you want to store the documents.
    
    For example, Contracts/ContractLifecycleManagement.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_note.png)
    
    Note The folder structure is created inside the site that you created earlier.
7. Select the named credential that you created earlier.
    
    See [Create a Named Credential for Salesforce Contracts Connector for Word Add-in Manually](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_a_named_credential_for_sf_connector_for_word_add-in_app.htm&release=264.0.0&type=5 "Create a named credential to connect Salesforce Contracts to External Document Storage. The authenticating user is required to be the same user who created the Microsoft Azure app and to have User Administrator permissions in Azure.").
8. Select **Microsoft OneDrive** as the storage drive type.
9. Save your changes.

[Create a SharePoint Site for Salesforce Contracts](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_a_site.htm&release=264.0.0&type=5 "Create a site in SharePoint to store Salesforce Contracts document templates and contract documents.")