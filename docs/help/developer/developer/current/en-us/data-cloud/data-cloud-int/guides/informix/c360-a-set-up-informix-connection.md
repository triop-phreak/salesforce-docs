---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 53b1bb05c0ff81cdb38f25c70dcb0f397b627d164aad993292d640acaf43e19b
title: Set Up an IBM Informix Connection (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/informix/c360-a-set-up-informix-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-informix-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1ae224c80e28e13f95f6d2de04b5e69ab40e4d57dc2ecbce25ba2ea052d451e8
products:
  - Data 360
---
# Set Up an IBM Informix Connection (Beta)

Set up the IBM Informix connection to start the flow of data into Data 360.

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

4.  On the Source tab, select **IBM Informix** and click **Next**.

5.  Enter a connection name, connection API name, and provide the authentication and connection details.

6.  For Authentication Details, enter the username and password to authenticate the user.

    1.  Optionally, for the SSL Server Certificate, enter the certificate string or upload the string as a .pem file.

7.  For Connection Details, provide the connection URL, port, database, and alternate servers.

    1.  For Connection URL, provide the hostname and port.

    2.  For Port, enter the port that the server is running on. The default is 50000, but it can be changed.

    3.  For Database, enter the database value generated at the time of IBM Informix setup.

    4.  Optionally, add Alternate Servers, which allows you to specify multiple servers in addition to the one configured in Server and Port. Separate servers with a comma. For example, AlternateServers=localhost:27018,localhost:27019.

    **note:** To learn more about connecting to IBM Informix, review [Getting started with IBM Informix](https://www.ibm.com/docs/en/informix-servers/12.10?topic=overview-getting-started).

8.  To review your configuration, click **Test Connection**.

9.  Click **Save**.

After the connector details are accepted, the connection is created and listed under Connectors. You can now create data streams.

## Next Step

- [Create an IBM Informix Data Stream (Beta)](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-informix-data-stream.md)
