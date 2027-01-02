---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 121692fdeb24182de59dfb3d65b97f12c4587eb489bb62ecb4c8275bcf95a54e
title: Set Up an OData Connection (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/odata/c360-a-set-up-odata-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-odata-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ade853ea00d1bffa042ecbc286b32997550fd123d6f3cc68f1001d6a3caaaa73
products:
  - Data 360
---
# Set Up an OData Connection (Beta)

Set up the OData connection to start the flow of data into Data 360.

**note:** This feature is a Beta Service. A customer may opt to try a Beta Service in its sole discretion. Any use of the Beta Service is subject to the applicable Beta Services Terms provided at [Agreements and Terms.](https://www.salesforce.com/company/legal/agreements/) If you have questions or feedback about this Beta Service, contact the Data 360 Connector team at [datacloud-connectors-beta@salesforce.com.](mailto:datacloud-connectors-beta@salesforce.com)

| User Permissions Needed |                                                             |
| ----------------------- | ----------------------------------------------------------- |
| To create a connection: | System Admin profile or Data Cloud Architect permission set |

Before you begin:

- Enable the Beta connector through the feature manager. See [Enable Data 360 Features](https://help.salesforce.com/s/articleView?id=data.c360_a_feature_manager.htm&type=5).
- Verify your admin has enabled firewalls on the system you want Data 360 to connect to by including these [IP addresses](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_ip_address_allowlist.htm&type=5) to your allowlists.
- Set up [OAuth based authentication](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_oauth_openid.htm&type=5) for OpenID.
- Create external and named credentials.

1.  In Data Cloud, click **Setup**, and select **Data Cloud Setup**.

2.  Under External Integrations, select **Other Connectors**.

3.  Click **New**.

4.  On the Source tab, select **OData** and click **Next**.

5.  Enter a connection name, connection API name, and provide the authentication and connection details.

6.  For Authentication Method, select either Basic or Named Credential or None.

    1.  For Basic, enter the username and password to authenticate the user. For the SSL Server Certificate, enter the certificate string or upload the string as a .pem file.

    2.  For Named Credential, select a credential from the dropdown. For the SSL Server Certificate, enter the certificate string or upload the string as a .pem file.

    3.  For None, enter the certificate string or upload the string as a .pem file.

7.  For Connection Details, optionally add the Connection URL and Feed URL. The URL may contain a complete URL or a regular expression. The general format is `https://<SERVER_NAME>.odata.org</PATH>`.

    - An OData Connection URL is the web address that identifies a data source or service exposing its data through the Open Data Protocol (OData). It acts as the entry point for accessing the data and is used by applications and tools that consume OData services. For Connection URLs, enter the URL OData service you want to connect to.

    - The OData Feed URL provides a way to retrieve and use data from an OData service in a structured and consistent manner. It is a special address that allows users to access and integrate data from an OData service into other applications. Use the Feed URL, when the OData service doesn't have a root document.

8.  To review your configuration, click **Test Connection**.

9.  Click **Save**.

After the connector details are accepted, the connection is created and listed under Connectors. You can now create data streams.

## Next Step

- [Create an OData Data Stream (Beta)](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-odata-data-stream.md)
