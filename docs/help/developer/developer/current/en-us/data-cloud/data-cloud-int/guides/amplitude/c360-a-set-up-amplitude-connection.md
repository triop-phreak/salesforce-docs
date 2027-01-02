---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b5084d38977cb560cf4f26dd34b636150f670a61a02e0f31b4b9fa625504a7fb
title: Set Up an Amplitude Connection (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/amplitude/c360-a-set-up-amplitude-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-amplitude-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 97695be107a747340e719e4204addc61a0d81dbea5f97df4917f71b3451a76cb
products:
  - Data 360
---
# Set Up an Amplitude Connection (Beta)

Set up an Amplitude connection to start the flow of data into Data 360. Before you begin, [prepare your Amplitude connection](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-prepare-amplitude-connection.md).

**note:** This feature is a Beta Service. A customer may opt to try a Beta Service in its sole discretion. Any use of the Beta Service is subject to the applicable Beta Services Terms provided at [Agreements and Terms.](https://www.salesforce.com/company/legal/agreements/) If you have questions or feedback about this Beta Service, contact the Data 360 Connector team at [datacloud-connectors-beta@salesforce.com.](mailto:datacloud-connectors-beta@salesforce.com)

| User Permissions Needed |                                                             |
| ----------------------- | ----------------------------------------------------------- |
| To create a connection: | System Admin profile or Data Cloud Architect permission set |

Before you begin:

- Enable the Beta connector through the feature manager. See [Enable Data 360 Features](https://help.salesforce.com/s/articleView?id=data.c360_a_feature_manager.htm&type=5).

1. In Data Cloud, click **Setup**, and select **Data Cloud Setup**.

2. Under External Integrations, select **Other Connectors**.

3. Click **New**.

4. On the Source tab, select **Amplitude** and click **Next**.

5. Enter a connection name and connection API name.

6. For Authentication Details, enter the Amplitude **API Key** and **Secret Key**.

7. (Optional) For **Region**, select the Amplitude data residency region. The default is **US**. You can also select **EU**.

8. To review your configuration, click **Test Connection**.

9. Click **Save**.

After the connector details are accepted, the connection is created and listed under Connectors. You can now create data streams.

## Next Step

- [Create an Amplitude Data Stream](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-amplitude-data-stream.md)
