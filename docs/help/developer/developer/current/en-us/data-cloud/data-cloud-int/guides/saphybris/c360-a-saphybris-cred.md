---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0d9126077cc9bb6627aedc6dc44171bd9b905dd687af54196cd6e15fa3f8e6ef
title: Create External Credentials for the SAP Hybris Connector (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/saphybris/c360-a-saphybris-cred.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-saphybris-cred.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7b23ba36f3bbea1cded3a91c54ab1c3f791759e2c6cb4bf58c2d851e97bdc49f
products:
  - Data 360
---
# Create External Credentials for the SAP Hybris Connector (Beta)

To ingest data from SAP Hybris to Data 360, set up an external credential for SAP Hybris.

Create an [OAuth based authentication](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_oauth_openid.htm&type=5) for OpenId before completing these steps.

1.  From Setup, in the Quick Find box, enter `Named Credentials`. Then select **Named Credentials** (1).

    ![namedcredential definition](https://developer.salesforce.com/media/NamedCred_13Aug2024.png)

2.  On the External Credentials tab (2), click **New**.

    -  Enter a label and name for your external credential. The name can’t contain spaces. You can use underscores.

    -  For Authentication Protocol, select **OAuth 2.0**.

    -  For Authentication Flow Type, select **Browser Flow**.

    -  For Authentication Provider, select the provider you created.

    -  Click **Save**.

3.  Add principal to external credentials

    -  In the external credentials that you created, under Principals, click **New**.

    -  Enter the parameter name. You can include spaces.

    -  For Identity Type, select **Named Principal**.

    -  Set the Sequence Number to `1`.

    -  Click **Save**.

4.  Authenticate your external credentials.

    -  Under Principals, from the Actions dropdown menu, select **Authenticate**.

    -  Follow the authentication flow and confirm access permissions.

    -  To connect Data Cloud to SAP Hybris, click **Allow**.

        After you authenticate, the status changes to Configured.

5.  Define the named credential.

    -  In the Named Credentials Tab, click **New**. Then enter a label and name. The name can't contain spaces, but you can use underscores.

    -  For the URL, enter `https://<tenant ID>.accounts.cloud.sap/admin` or `https://<tenant ID>.accounts.ondemand.com/admin`.

    -  For external credentials, select the credential that you created.

    -  Click **Save**.

6.  Enable external credentials access.

    -  From Setup, in the Quick Find box, enter `Profiles`. Then select it.

    -  Click **System Administrator**.

    -  On the Enable External Credential Principal Access tab, click **Edit**.

    -  Add the external credentials principal that you created to the Enabled External Credentials Principals column.

    -  Click **Save**.

## Next Step

- [Set Up an SAP Hybris Connection (Beta)](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-saphybris-connection.md)
