---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2d2ea66785564517be618ed5856e7ac1debe58c636e6cdef0bc5133dc120b9db
title: Set Up a Zendesk Connection (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/zendesk/c360-a-set-up-zendesk-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-zendesk-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2df4e97581392244bb76c3e8e63bcf63cd1aeb98000edca5ecd8de2de6cf5714
products:
  - Data 360
---
# Set Up a Zendesk Connection (Beta)

Set up the Zendesk connection to start the flow of data into Data 360.

**note:** This feature is a Beta Service. A customer may opt to try a Beta Service in its sole discretion. Any use of the Beta Service is subject to the applicable Beta Services Terms provided at [Agreements and Terms.](https://www.salesforce.com/company/legal/agreements/) If you have questions or feedback about this Beta Service, contact the Data 360 Connector team at [datacloud-connectors-beta@salesforce.com.](mailto:datacloud-connectors-beta@salesforce.com)

| User Permissions Needed |                                                             |
| ----------------------- | ----------------------------------------------------------- |
| To create a connection: | System Admin profile or Data Cloud Architect permission set |

Before you begin:

- Enable the Beta connector through the feature manager. See [Enable Data 360 Features](https://help.salesforce.com/s/articleView?id=data.c360_a_feature_manager.htm&type=5).
- Verify your admin has enabled firewalls on the system you want Data 360 to connect to by including these [IP addresses](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_ip_address_allowlist.htm&type=5) to your allowlists.

1.  In Data Cloud, click **Setup**, and select **Data Cloud Setup**.

2.  Under **External Integrations**, select **Other Connectors**.

3.  Click **New**.

4.  On the Source tab, select **Zendesk** and click **Next**.

5.  Enter a connection name and a connection API name.

6.  Enter your Zendesk email (username) and a Zendesk API token. Ensure that the user associated with the username you provide has access to the content you want to ingest, as the connector gets the same access permissions as this user. Learn how to generate Zendesk API tokens in [Zendesk Help](https://support.zendesk.com/hc/en-us/articles/4408889192858-Managing-API-token-access-to-the-Zendesk-API#topic_bsw_lfg_mmb).

1.  Enter the connection URL. This is your Zendesk Support URL. The expected URL format is `https://{subdomain}.zendesk.com`.

2.  To review your configuration, click **Test Connection**.

3.  Click **Save**.

At this point, Data 360 creates the connection, and you now create data streams for either structured data such as tables, or unstructured data such as knowledge articles.

## Next Steps

- [Create a Zendesk Structured Data Stream](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-zendesk-data-stream.md)
- [Create a Zendesk Unstructured Data Lake Object](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-zendesk-udlo.md)
