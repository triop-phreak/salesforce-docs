---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a853f9ffad5601c7c65641621e8f151976a47e0db021bfacb4a30dd6b65c3c58
title: Set Up a Stripe Connection (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/stripe/c360-a-set-up-stripe-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-stripe-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 00beaea475746092e43d25702f30de3725aa57f097fe77e93e3e828dc3cf90fe
products:
  - Data 360
---
# Set Up a Stripe Connection (Beta)

Set up the Stripe connection to start the flow of data into Data 360.

**note:** This feature is a Beta Service. A customer may opt to try a Beta Service in its sole discretion. Any use of the Beta Service is subject to the applicable Beta Services Terms provided at [Agreements and Terms.](https://www.salesforce.com/company/legal/agreements/) If you have questions or feedback about this Beta Service, contact the Data 360 Connector team at [datacloud-connectors-beta@salesforce.com.](mailto:datacloud-connectors-beta@salesforce.com)

| User Permissions Needed |                                                             |
| ----------------------- | ----------------------------------------------------------- |
| To create a connection: | System Admin profile or Data Cloud Architect permission set |

Before you begin:

- Enable the Beta connector through the feature manager. See [Enable Data 360 Features](https://help.salesforce.com/s/articleView?id=data.c360_a_feature_manager.htm&type=5).
- Verify your admin has enabled firewalls on the system you want Data 360 to connect to by including these [IP addresses](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_ip_address_allowlist.htm&type=5) to your allowlists.

1.  In Data Cloud, click **Setup**, and select **Data Cloud Setup**.

2.  Under External Integrations, select **Other Connectors**.

3.  Click **New**.

4.  On the Source tab, select **Stripe** and click **Next**.

5.  Enter a connection name, connection API name, and provide the authentication and connection details.

6.  For Authentication Details, enter the API key.

    1.  Go to the Developer section of the Stripe dashboard.
    2.  From API Keys and Secret key, click **Reveal live API Key**.

7.  For Connection Details, specify the Account ID of the account that you want to use. By default, the provider uses the authenticated account.

    1.  Go to the Connected Accounts section of the Stripe dashboard.

    2.  From the dropdown, select the ID of the connected account.

    Get the ID of a connected account from the Stripe dashboard, in the Connected Accounts section.

8.  To review your configuration, click **Test Connection**.

9.  Click **Save**.

After the connector details are accepted, the connection is created and listed under Connectors. You can now create data streams.

## Next Step

- [Create a Stripe Data Stream (Beta)](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-stripe-data-stream.md)
