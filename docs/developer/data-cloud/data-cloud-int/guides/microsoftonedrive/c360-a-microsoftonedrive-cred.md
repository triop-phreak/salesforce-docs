---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b8a5ce4df6fb3b558ece50f0bde3d0bdecf297459941a6089e0505c9fef77783
title: Create External Credentials for the Microsoft OneDrive Connector (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/microsoftonedrive/c360-a-microsoftonedrive-cred.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-microsoftonedrive-cred.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 90fb56e3fad99f2e4401da7022233c1fdff11781241aaee5bde41565acc77ea7
products:
  - Data 360
---
# Create External Credentials for the Microsoft OneDrive Connector (Beta)

To ingest data from Microsoft OneDrive to Data 360, set up an external credential for Microsoft OneDrive.

## Before You Begin

Use the Salesforce-managed Microsoft OAuth provider to reduce the setup required for a Microsoft OneDrive connection. To use your own Microsoft OAuth application instead, configure [OAuth-based authentication for Microsoft](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_oauth_microsoft.htm&type=5) in Setup before completing these steps.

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

    5.  Click **Save**.

4.  Authenticate your external credentials.

    1.  Under Principals, from the Actions dropdown menu, select **Authenticate.**

    2.  Follow the authentication flow and confirm access permissions.

    3.  To connect Data Cloud to Microsoft OneDrive, click **Allow**.

        After you authenticate, the status changes to Configured.

5.  Define the named credential.

    1.  In the Named Credentials Tab, click **New**. Then enter a label and name. The name can't contain spaces, but you can use underscores.

    2.  For the URL, enter `https://www.onedrive.microsoft.com`.

    3.  For external credentials, select the credential that you created.

    4.  Click **Save**.

6.  Enable external credentials access.

    1.  From Setup, in the Quick Find box, enter `Profiles`. Then select it.

    2.  Click **System Administrator**.

    3.  On the Enable External Credential Principal Access tab, click **Edit**.

    4.  Add the external credentials principal that you created to the Enabled External Credentials Principals column.

    5.  Click **Save**.

## Next Step

- [Set Up a Microsoft OneDrive Connection (Beta)](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-microsoftonedrive-connection.md)
