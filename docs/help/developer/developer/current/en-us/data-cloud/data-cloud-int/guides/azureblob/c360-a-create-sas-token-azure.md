---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: af89bd965c09f841f67abdc3ad8286b12c6bf8992ac42f073181cf267dc62acf
title: Create an Azure Container SAS Token
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/azureblob/c360-a-create-sas-token-azure.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-sas-token-azure.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 66dbea064553c88aef489839cb0db8452e0533c7749818357a97becad4469f27
products:
  - Data 360
---
# Create an Azure Container SAS Token

Container Shared Access Signature (SAS) tokens give access to files in your Azure Storage Container.

To create SAS tokens:

1.  Sign in to the Azure portal and go to your Azure Storage account.

2.  In your Azure container, from Settings, click **Shared access tokens**.

3.  Create a SAS token with these settings.

    - Signing Method - Account Key
    - Required Permissions - read, delete, list
    - Expiry - Set an expiration date that matches your organization's security policies. We recommend a date between 1–3 months.
    - Allowed Protocols - HTTPS only

4.  Copy the Blob SAS Token and Blob SAS Url. They’re used in [Set Up an Azure Blob Storage Connection](https://help.salesforce.com/s/articleView?id=c360_a_set_up_azure_connection.htm&type=5)

    You must regenerate the SAS token before its expiration or when there's a change in the Container URL or Container Path of Data 360 Azure Blob Storage Connector. Data 360 Azure Blob Storage Connector doesn't support Azure account or Azure file tokens.
