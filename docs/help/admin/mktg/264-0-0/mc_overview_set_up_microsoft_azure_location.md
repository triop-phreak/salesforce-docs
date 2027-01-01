---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f10c8271fc8f720bd4f7e542eae584110a88658a1d1ec7605df17e070216f6c3
title: Set Up a Microsoft Azure Blob Storage File Location in Marketing Cloud Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_overview_set_up_microsoft_azure_location.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_overview_set_up_microsoft_azure_location.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1206323e834018b924c5557023c2c418e43174a48a8416bcce1c0c45f1ff3632
description: Transferring files directly from Microsoft Azure is faster than transferring files from the Enhanced FTP server that’s built in to Marketing Cloud Engagement. You can grant Marketing Cloud Engagement access to your cloud storage through Microsoft Azure Directory or Shared Access Signatures.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Set Up a Microsoft Azure Blob Storage File Location in Marketing Cloud Engagement

Transferring files directly from Microsoft Azure is faster than transferring files from the Enhanced FTP server that’s built in to Marketing Cloud Engagement. You can grant Marketing Cloud Engagement access to your cloud storage through Microsoft Azure Directory or Shared Access Signatures.

To complete this task, you must have administrative permissions to view and manage file locations.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_note.png)

Note For importing a file from Azure locations, only Block Blobs are supported.

1. In Marketing Cloud Engagement Setup, in the Quick Find box, enter file, and then select **File Locations**.
2. Click **Create**.
3. Complete the information in the Properties section.
    1. For **Name**, enter a unique name that’s recognizable when creating an activity in Marketing Cloud Engagement.
    2. For **External Key**, enter a unique key that identifies the file location when using the API.
    3. For **Description**, enter details that help further identify the file location when creating an activity in Marketing Cloud Engagement.
4. For the location type, select **Azure Blob Storage**.
5. Complete the location information.
    1. For **Authorization Type**, select the authorization method used to grant Marketing Cloud Engagement delegated access to the storage location.
    2. For **Storage Account Name**, enter the name of your Azure Blob Storage account.
    3. For **Container Name**, enter the name of the container that you want to target in your Azure Blob Storage account.
    4. For **Relative Path**, enter the relative location or folder path inside the container. Don’t use a leading or trailing forward slash ("/") in your path.
    5. For **Tenant ID**, enter the Azure Tenant ID. This step is only necessary if you use Active Directory authorization.
    6. For **Client ID**, enter the Azure Client ID. This step is only necessary if you use Active Directory authorization.
    7. For **Client Secret**, enter the Azure Client Secret. This step is only necessary if you use Active Directory authorization.
    8. For **SAS Query String**, enter the Blob SAS token. This step is only necessary if you use Shared Access Token authorization.
6. Save the file location.
7. In Azure, grant the appropriate permissions. To import data from Azure, grant both List and Read permissions. To export data to Azure, grant either Write or Create permissions.

#### See Also

- [Configure a Trigger Automation](https://help.salesforce.com/s/articleView?id=mktg.mc_as_define_a_file_trigger_automation.htm&language=en_US)
- [How to Use the File Transfer Activity in Automation Studio](https://help.salesforce.com/s/articleView?id=mktg.mc_as_using_the_file_transfer_activity.htm&language=en_US)