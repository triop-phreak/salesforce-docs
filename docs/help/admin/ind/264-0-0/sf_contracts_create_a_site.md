---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e151380a2cd61fd1915c62b6bb5468a2feda3e7bd96a0935db45eb3b0908c7b0
title: Create a SharePoint Site for Salesforce Contracts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_create_a_site.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_a_site.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f82752b226875a170c75d3aab0cc3bb6fcf0585c6bd6b6e2c9a011b3a81170c9
description: Create a site in SharePoint to store Salesforce Contracts document templates and contract documents.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Create a SharePoint Site for Salesforce Contracts

Create a site in SharePoint to store Salesforce Contracts document templates and contract documents.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_note.png)

Note This step is part of manually integrating [Microsoft 365 Azure with Salesforce](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_integrate_microsoft_365_azure_with_salesforce.htm&type=5&language=en_US). To refer to guided setup, see [Set Up Microsoft 365 and Azure Integration Using Guided Setup](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_set_up_microsoft_365_and_azure_integration_using_guided_setup.htm&type=5&language=en_US).

 
| USER PERMISSIONS NEEDED |   |
| --- | --- |
| To create a site in SharePoint: | System Administrator with Azure Tenant Administrator access |

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Unlimited**, **Professional**, and **Developer** Editions |

1. Create a SharePoint site.
    1. Log in to your [OneDrive](https://www.microsoft.com/en-gb/microsoft-365/onedrive/online-cloud-storage) account.
    2. Click ![Apps Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_apps_icon_11.png), and then click **SharePoint**.
    3. Click **Create site**, and then click **Team site**.
    4. Enter a site name without any spaces.
    5. Click **Next**.
    6. To add members, search for and select the admin user.
        
        Users added to the site have access to all the folders and documents saved on the site. Salesforce recommends only the Microsoft Admin to be a member to preserve the integrity of the documents.
    7. Click **Finish**.
2. Extract the drive ID.
    1. Go to [Graph Explorer](https://developer.microsoft.com/en-us/graph/graph-explorer) and log in with your Microsoft credentials.
    2. In the Request body, select **GET**, v1.0, and paste `https://graph.microsoft.com/v1.0/me/followedSites` endpoint to retrieve your site details.
    3. Click **Run query**.
    4. From the Response, copy and save the site ID for the site that you created in step 1.
        
        ![The Site ID is visible.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_siteid_9.png)
    5. In the graph-explorer, select **GET**, v1.0, and paste `https://graph.microsoft.com/v1.0/sites/<SITE ID>/drives`.
    6. Replace the <Site ID> placeholder with the site ID that you copied in step 2d.
    7. Click **Run query**.
    8. From the Response, copy and save the drive ID. Use the drive ID while configuring the external document storage.
        
        ![The document storage ID is visible.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_driveid_10.png)