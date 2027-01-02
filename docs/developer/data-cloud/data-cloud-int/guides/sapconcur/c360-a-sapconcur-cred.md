---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a324a12a24e4faf4731868628630d4024ed046fe60e3202b39d846b03360ede9
title: Create External Credentials for the SAP Concur Connector
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/sapconcur/c360-a-sapconcur-cred.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-sapconcur-cred.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 95a6f30df0cf016085d6929b6b0dfc64b534d19bb7f805e0b93b93b35782de6d
products:
  - Data 360
---
# Create External Credentials for the SAP Concur Connector

To ingest data from SAP Concur to Data 360, set up an external credential for SAP Concur.

**note:** Steps and links that are outside of Salesforce content aren't regularly updated and may not be accurate.

## Before You Begin

- [Create and register a custom OAuth application](https://cdn.cdata.com/help/FNK/jdbc/pg_oauthcustomappcreate.htm) in the SAP Concur admin console.

  - Your Authorization Endpoint URL resembles:

    - `https://{region}.api.concursolutions.com/oauth2/v0/authorize`

  - Your Token Endpoint URL resembles:

    - `https://{region}.api.concursolutions.com/oauth2/v0/token`

  - Note the required scopes and grants.

- Create an [OAuth-based authentication](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_oauth_openid.htm&type=5).

- Verify the connection by pasting the value of Test-Only Initialization URL into your browser.

## Set Up an External Credential

1.  From Setup, in the Quick Find box, enter `Named Credentials`. Then select **Named Credentials** (1).

    ![namedcredential definition](https://developer.salesforce.com/media/NamedCred_13Aug2024.png)

2.  On the External Credentials tab (2), click **New**.

    -  Enter a label and name for your external credential. The name can’t contain spaces. You can use underscores.

    -  For Authentication Protocol, select **OAuth 2.0**.

    -  For Authentication Flow Type, select **Browser Flow**.

    -  For Authentication Provider, select the provider you created.

    -  Click **Save**.

3.  Add principal to external credentials.

    -  In the external credentials that you created, under Principals, click **New**.

    -  Enter the parameter name. You can include spaces.

    -  For Identity Type, select **Named Principal**.

    -  Set the Sequence Number to `1`.

    -  Click **Save**.

4.  Authenticate your external credentials.

    -  Under Principals, from the Actions dropdown menu, select **Authenticate**.

    -  Follow the authentication flow and confirm access permissions.

    -  To connect Data Cloud to SAP Concur, click **Allow**.

        After you authenticate, the status changes to Configured.

5.  Define the named credential.

    -  In the Named Credentials Tab, click **New**. Then enter a label and name. The name can't contain spaces, but you can use underscores.

    -  For the URL, enter `https://us2.concursolutions.com/`. The `us2` represents the region where your Concur instance is hosted.

    -  For external credentials, select the credential that you created.

    -  Click **Save**.

6.  Enable external credentials access.

    -  From Setup, in the Quick Find box, enter `Profiles`. Then select it.

    -  Click **System Administrator**.

    -  On the Enable External Credential Principal Access tab, click **Edit**.

    -  Add the external credentials principal that you created to the Enabled External Credentials Principals column.

    -  Click **Save**.

## Next Step

- [Set Up the SAP Concur Connector](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-sapconcur-connection.md)
