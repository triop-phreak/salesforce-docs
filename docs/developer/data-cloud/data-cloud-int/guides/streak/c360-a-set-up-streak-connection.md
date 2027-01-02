---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a995839b8fbe45af45d7b63f785b91f2a8c01d845f9f266f0c317f24665c7a7c
title: Set Up a Streak Connection (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/streak/c360-a-set-up-streak-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-streak-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 74cc6c218a2175e7274a68d12e8bf399ef9de611c9c4632e394e05dfc78ee954
products:
  - Data 360
---
# Set Up a Streak Connection (Beta)

Set up the Streak connection to start the flow of data into Data 360.

**note:** This feature is a Beta Service. A customer may opt to try a Beta Service in its sole discretion. Any use of the Beta Service is subject to the applicable Beta Services Terms provided at [Agreements and Terms.](https://www.salesforce.com/company/legal/agreements/) If you have questions or feedback about this Beta Service, contact the Data 360 Connector team at [datacloud-connectors-beta@salesforce.com.](mailto:datacloud-connectors-beta@salesforce.com)

| User Permissions Needed |                                                             |
| ----------------------- | ----------------------------------------------------------- |
| To create a connection: | System Admin profile or Data Cloud Architect permission set |

Before you begin:

- Enable the Beta connector through the feature manager. See [Enable Data 360 Features](https://help.salesforce.com/s/articleView?id=data.c360_a_feature_manager.htm&type=5).
- Verify your admin has enabled firewalls on the system you want Data 360 to connect to by including these [IP addresses](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_ip_address_allowlist.htm&type=5) to your allowlists.

1.  In Salesforce, click **Setup**, and select **Data Cloud Setup**.

2.  Under External Integrations, select **Other Connectors**.

3.  Click **New**.

4.  On the Source tab, select **Streak** and click **Next**.

5.  Enter a connection name, connection API name, and provide the authentication details.

6.  Generate an API key for authentication outside of Salesforce.

    1.  If not already installed, add [Streak](https://www.streak.com/) to Chrome and install the extension. Google Chrome and Safrai are the only supported browsers.

    2.  From Gmail, click the **Streak** icon and select **Integrations** from the dropdown.

    3.  Under Integrations, go to **Streak API**.

    4.  Select **Get API Key**.

7.  Enter the API Key value.

8.  To review your configuration, click **Test Connection**.

9.  Click **Save**.

After the connector details are accepted, the connection is created and listed under Connectors. You can now create data streams.

## Next Step

- [Create a Streak Data Stream (Beta)](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-streak-data-stream.md)
