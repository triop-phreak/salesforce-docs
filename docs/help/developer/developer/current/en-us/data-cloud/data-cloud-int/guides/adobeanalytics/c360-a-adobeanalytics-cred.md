---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2f3d8d3c2754aaee849cd325bd33132cb187ef16244de98613c95029341b578b
title: Create External Credentials for Adobe Analytics (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/adobeanalytics/c360-a-adobeanalytics-cred.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-adobeanalytics-cred.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4ea741fa8d8c79950940ff5e7f4cccf2b8a449ad2cf497a0dc58d86a81f5410b
products:
  - Data 360
---
# Create External Credentials for Adobe Analytics (Beta)

To ingest data from Adobe Analytics to Data 360, set up an external credential.

Before you begin:

- Complete [Prepare Your Adobe Analytics Connection](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-prepare-adobeanalytics-connection.md).

- Enable **Analysis Workspace Access** in Adobe Developer Console.

- Add the Adobe Analytics API to a new project in Adobe Developer Console. Configure the API to use **Server-to-Server Authentication** and the relevant product profile. Gather the Client ID, Client Secret, Organization ID, and Technical Account ID.

- Create the [OAuth based authentication](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_oauth_openid.htm&type=5) in Setup.

1.  From Setup, in the Quick Find box, enter `Named Credentials`. Then select **Named Credentials** (1).

    ![namedcredential definition](https://developer.salesforce.com/media/NamedCred_13Aug2024.png)

2.  On the External Credentials tab (2), click **New**.

    1.  Enter a label and name for your external credential. The name can’t contain spaces. You can use underscores.

    2.  For Authentication Protocol, select **OAuth 2.0**.

    3.  For Authentication Flow Type, select **Client Credentials with Client Secret Flow**.

    4.  For Authentication Provider, select the provider you created.

    5.  For Scope, enter the following scopes: `openid` `AdobeID` `read_organizations` `additional_info.job_function` `additional_info.projectedProductContext`.

    6.  For Identity Provider URL, enter `https://ims-na1.adobelogin.com/ims/token/v3`.

    7.  Click **Save**.

3.  Add principal to external credentials

    1.  In the external credentials that you created, under Principals, click **New**.

    2.  Enter the parameter name. You can include spaces.

    3.  For Identity Type, select **Named Principal**.

    4.  Set the Sequence Number to `1`.

    5.  Click **Save**.

4.  Authenticate your external credentials.

    1.  Under Principals, from the Actions dropdown menu, select **Authenticate.**

    2.  Follow the authentication flow and confirm access permissions.

    3.  To connect Data Cloud to Adobe Analytics click **Allow**.

        After you authenticate, the status changes to Configured.

5.  Define the named credential.

    1.  In the Named Credentials Tab, click **New**. Then enter a label and name. The name can't contain spaces, but you can use underscores.

    2.  For the URL, enter `https://www.business.adobe.com`.

    3.  For external credentials, select the credential that you created.

    4.  Click **Save**.

6.  Enable external credentials access.

    1.  From Setup, in the Quick Find box, enter `Profiles`. Then select it.

    2.  Click **System Administrator**.

    3.  On the Enable External Credential Principal Access tab, click **Edit**.

    4.  Add the external credentials principal that you created to the Enabled External Credentials Principals column.

    5.  Click **Save**.

## Next Step

- [Set Up an Adobe Analytics Connection (Beta)](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-adobeanalytics-connection.md)
