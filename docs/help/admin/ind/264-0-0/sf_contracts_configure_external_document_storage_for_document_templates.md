---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4c85b2175135a53058b91fb68903488621951c6a59ba4129d4012a10b7dac8c0
title: Configure External Document Storage for Document Templates Manually
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_configure_external_document_storage_for_document_templates.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_configure_external_document_storage_for_document_templates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 124fb56de74a5ba50cec82e4048ab6de2ad77ab00ed333e0f6065c6717b171a8
description: To store document template files in a single location, specify the Microsoft OneDrive location in External Document Storage Configuration.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Configure External Document Storage for Document Templates Manually

To store document template files in a single location, specify the Microsoft OneDrive location in External Document Storage Configuration.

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
3. Select **Document Templates** as the target object.
4. For Record Type, select **All**.
5. In **Enter Document Storage Identifier**, paste the drive ID that you extracted while creating a SharePoint .
6. In **Document Path**, specify the path of the folder where you want to store the documents.
    
    For example, DocumentTemplates.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_note.png)
    
    Note The folder structure is created inside the SharePoint site that you created earlier.
7. Select the Name Credential that you created earlier.
    
    See [Create a Named Credential for Salesforce Contracts Connector for Word Add-in Manually](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_a_named_credential_for_sf_connector_for_word_add-in_app.htm&release=264.0.0&type=5 "Create a named credential to connect Salesforce Contracts to External Document Storage. The authenticating user is required to be the same user who created the Microsoft Azure app and to have User Administrator permissions in Azure.").
8. Select **Microsoft OneDrive** as the storage drive type.
9. Save your changes.
    
    After you save your changes, the record type field for the document template is blank.

**See Also**

[Create a SharePoint Site for Salesforce Contracts](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_a_site.htm&release=264.0.0&type=5 "Create a site in SharePoint to store Salesforce Contracts document templates and contract documents.")