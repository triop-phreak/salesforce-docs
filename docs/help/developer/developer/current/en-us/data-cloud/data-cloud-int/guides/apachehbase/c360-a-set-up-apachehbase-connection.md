---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6daa1d07bc40e18b53b5d0b9fcee1e3cf4348bdad2db919c2a2df5a5d87d7663
title: Set Up an Apache HBase Connection (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/apachehbase/c360-a-set-up-apachehbase-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-apachehbase-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0dca1c19fa265bc33b33e6541dca83c89d8f35690d247aeb33c871614c1260e4
products:
  - Data 360
---
# Set Up an Apache HBase Connection (Beta)

Set up the Apache HBase connection to start the flow of data into Data 360.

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

4.  On the Source tab, select **Apache HBase** and click **Next**.

5.  Enter a connection name, connection API name, and provide the authentication and connection details.

6.  For Authentication Details, provide the username, password and SSL Server Certificate.

    1.  For Username and Password, enter the credentials to authenticate the user.

    2.  For SSL Server Certificate, enter the certificate string or upload the string as a .pem file.

7.  For Connection Details, provide the connection URL and port.

    1.  For Connection URL, enter the URL that starts with https://.

    2.  For Port, enter the port that the server is running on. The default is 8080, but it can be changed.

    **note:** To learn more about connecting to Apache HBase, review their [Reference Guide](https://hbase.apache.org/book.html).

8.  To review your configuration, click **Test Connection**.

9.  Click **Save**.

After the connector details are accepted, the connection is created and listed under Connectors. You can now create data streams.

## Next Step

- [Create an Apache HBase Data Stream (Beta)](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-apachehbase-data-stream.md)
