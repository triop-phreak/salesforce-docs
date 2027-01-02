---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1f80640a3283cc00cd5cedd126e5fde94f2fd07cbfe3013ef23a5eb010aa54fd
title: Create External Credentials for the Microsoft SharePoint Structured Connector (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/microsoftsharepoint/c360-a-microsoftsharepoint-cred.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-microsoftsharepoint-cred.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c70096c628a651e5c4eeeeaf621a2fe9beca2d5e31bc3a972888476b99e8e34f
products:
  - Data 360
---
# Create External Credentials for the Microsoft SharePoint Structured Connector (Beta)

To ingest structured data from Microsoft SharePoint to Data 360, set up an external credential for Microsoft SharePoint.

## Before You Begin

Use the Salesforce-managed Microsoft OAuth provider to reduce the setup required for a Microsoft SharePoint connection. To use your own Microsoft OAuth application instead, configure a [Microsoft Azure app](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_a_microsoft_azure_app.htm&type=5) and create [OAuth-based authentication for Microsoft](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_oauth_microsoft.htm&type=5).

## Set Up an External Credential

1.  From Setup, in the Quick Find box, enter `Named Credentials`. Then select **Named Credentials** (1).

    ![namedcredential definition](https://developer.salesforce.com/media/NamedCred_13Aug2024.png)

2.  On the External Credentials tab (2), click **New**.

    1.  Enter a label and name for your external credential. The name can’t contain spaces. You can use underscores.

    2.  For Authentication Protocol, select **OAuth 2.0**.

    3.  For Authentication Flow Type, select **Browser Flow**.

    4.  For Authentication Provider, select the Salesforce-managed Microsoft OAuth provider or the provider you created.

    5.  Click **Save**.

3.  Add principal to external credentials

    1.  In the external credentials that you created, under Principals, click **New**.

    2.  Enter the parameter name. You can include spaces.

    3.  For Identity Type, select **Named Principal**.

    4.  Set the Sequence Number to `1`.

    6.  Click **Save**.

4.  Authenticate your external credentials.

    1.  Under Principals, from the Actions dropdown menu, select **Authenticate.**

    2.  Follow the authentication flow and confirm access permissions.

    3.  To connect Data Cloud to Microsoft SharePoint, click **Allow**.

        After you authenticate, the status changes to Configured.

5.  Define the named credential.

    1.  In the Named Credentials Tab, click **New**. Then enter a label and name. The name can't contain spaces, but you can use underscores.

    2.  For the URL, enter `https://www.sharepoint.microsoft.com`.

    3.  For external credentials, select the credential that you created.

    4.  Click **Save**.

6.  Enable external credentials access.

    1.  From Setup, in the Quick Find box, enter `Profiles`. Then select it.

    2.  Click **System Administrator**.

    3.  On the Enable External Credential Principal Access tab, click **Edit**.

    4.  Add the external credentials principal that you created to the Enabled External Credentials Principals column.

    5.  Click **Save**.

## Locate Your SharePoint Site ID

You need your SharePoint Site ID to create a data stream. Ask your SharePoint administrator, or do **one** of the following:

- Go to the SharePoint site and click **Settings**. Select **Site information**. The ID is located under the URL heading.

- Alternatively, place the URL of your SharePoint site within a browser and append `/_api/site/id/` to the end of the URL. For example: `https://yoursite.sharepoint.com/sites/dir/_api/site/id`. The API returns a message. Note the value for `Edm.Guid`. This is your Site ID.

## Next Step

- [Set Up a Microsoft SharePoint Structured Connection](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-microsoftsharepoint-connection.md)
