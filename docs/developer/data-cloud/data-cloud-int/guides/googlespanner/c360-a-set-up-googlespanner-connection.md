---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f52661a6b28b005f46589b107a79a424b9154dca089bf860d377d7a40af47450
title: Set Up a Google Cloud Spanner Connection (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/googlespanner/c360-a-set-up-googlespanner-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-googlespanner-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0056de4607053ed5459c74fa7cfe34820e6b80ad738abf5f08947bbb46257ab5
products:
  - Data 360
---
# Set Up a Google Cloud Spanner Connection (Beta)

Set up a Google Cloud Spanner connection to start the flow of data into Data 360.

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

4.  On the Source tab, select **Google Cloud Spanner** and click **Next**.

5.  Enter a connection name and connection API name.

6.  For Authentication Details, enter your **GCP Service Account JSON** or upload the Google application credentials JSON file.

7.  For Connection Details, complete these fields.

    Learn more about the connection details in the [Google Cloud Spanner documentation](https://cloud.google.com/spanner/docs).

    1.  Enter the **GCP Project ID** for the project that contains your Google Cloud Spanner instance.

    2.  Enter the **Spanner Instance ID** for the Google Cloud Spanner instance that you want to connect to.

    3.  Enter the **Database** name.

    4.  (Optional) Enter the **Schema** name.

8.  To review your configuration, click **Test Connection**.

9.  Click **Save**.

After the connector details are accepted, the connection is created and listed under Connectors. You can now create data streams.

## Next Step

- [Create a Google Cloud Spanner Data Stream (Beta)](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-googlespanner-data-stream.md)
