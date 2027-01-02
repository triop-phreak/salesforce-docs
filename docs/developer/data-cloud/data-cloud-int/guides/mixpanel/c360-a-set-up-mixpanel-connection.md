---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b531c46ea37dcba2dc84e3b0fe4b6f4082d4cd422d41e6e7436cd21bc98e1d7a
title: Set Up a Mixpanel Connection (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/mixpanel/c360-a-set-up-mixpanel-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-mixpanel-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e314603767dda8914bff3dc437aa57f0a6b99dcda20c07172707668fc03fc81a
products:
  - Data 360
---
# Set Up a Mixpanel Connection (Beta)

Set up a Mixpanel connection to start the flow of data into Data 360. Before you begin, [prepare your Mixpanel connection](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-prepare-mixpanel-connection.md).

**note:** This feature is a Beta Service. A customer may opt to try a Beta Service in its sole discretion. Any use of the Beta Service is subject to the applicable Beta Services Terms provided at [Agreements and Terms.](https://www.salesforce.com/company/legal/agreements/) If you have questions or feedback about this Beta Service, contact the Data 360 Connector team at [datacloud-connectors-beta@salesforce.com.](mailto:datacloud-connectors-beta@salesforce.com)

| User Permissions Needed |                                                             |
| ----------------------- | ----------------------------------------------------------- |
| To create a connection: | System Admin profile or Data Cloud Architect permission set |

Before you begin:

- Enable the Beta connector through the feature manager. See [Enable Data 360 Features](https://help.salesforce.com/s/articleView?id=data.c360_a_feature_manager.htm&type=5).

1. In Data Cloud, click **Setup**, and select **Data Cloud Setup**.

2. Under External Integrations, select **Other Connectors**.

3. Click **New**.

4. On the Source tab, select **Mixpanel** and click **Next**.

5. Enter a connection name and connection API name.

6. For Authentication Details, enter the Mixpanel service account **Username** and **Password**.

7. For Connection Details, enter the Mixpanel **Project ID**.

8. (Optional) For **Region**, select the Mixpanel data residency region. The default is **US**. Select **Europe** or **India** for projects that use those data residency regions.

   If you change the region after importing metadata, reimport the Mixpanel metadata before you create or run a data stream.

9. To review your configuration, click **Test Connection**.

10. Click **Save**.

After the connector details are accepted, the connection is created and listed under Connectors. You can now create data streams.

## Next Step

- [Create a Mixpanel Data Stream](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-mixpanel-data-stream.md)
