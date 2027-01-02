---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c977454bf50ab704f42cb49d22bbed267db51f25d83ff717ca7da6cd3284c322
title: Set Up an SAP IQ Connection (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/sapiq/c360-a-set-up-sapiq-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-sapiq-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 75a70bf1b10b55f9880eb438a7caefd83a9426ff91dda02d38d93f725b371f4d
products:
  - Data 360
---
# Set Up an SAP IQ Connection (Beta)

Set up the SAP IQ connection to start the flow of data into Data 360.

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

4.  On the Source tab, select **SAP IQ** and click **Next**.

5.  Enter a connection name, connection API name, and provide the authentication and connection details.

6.  For Authentication Details, enter the username and password to authenticate the user.

    1.  For SSL Server Certificate,  enter the whole SSL certificate string, an SHA-1 certificate string, or upload the string as a .pemfile.

7.  For Connection Details, provide the connection URL, port and database.

    1.  For Connection URL, provide the Fully Qualified Domain Name (FQDN).

    2.  For Port, enter the port that the server is running on. The default is 2638, but it can be changed.

    3.  For Database, enter the database schema you want to query.

    **note:** To learn more about connecting to SAP IQ, review the [SAP Help Portal](https://infocenter.sybase.com/help/index.jsp?topic=/com.sybase.infocenter.dc38159.1520/html/iqintro/Scic.htm).

8.  To review your configuration, click **Test Connection**.

9.  Click **Save**.

After the connector details are accepted, the connection is created and listed under Connectors. You can now create data streams.

## Next Step

- [Create a SAP IQ Data Stream (Beta)](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-sapiq-data-stream.md)
