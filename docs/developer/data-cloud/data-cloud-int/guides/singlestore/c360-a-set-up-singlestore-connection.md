---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4e11de4f8268eafebd3f11e3d62782f04b4ef6de6af4de34cd655d2aed46c893
title: Set Up a SingleStore Connection (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/singlestore/c360-a-set-up-singlestore-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-singlestore-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dce76ead31ae4b76eb7aa3f38f15b1f51868f7d8c6fb0393c4df8a53783c8848
products:
  - Data 360
---
# Set Up a SingleStore Connection (Beta)

Set up a SingleStore connection to start the flow of data into Data 360.

| User Permissions Needed |                                                             |
| ----------------------- | ----------------------------------------------------------- |
| To create a connection: | System Admin profile or Data Cloud Architect permission set |

**note:** This feature is a Beta Service. A customer may opt to try a Beta Service in its sole discretion. Any use of the Beta Service is subject to the applicable Beta Services Terms provided at [Agreements and Terms.](https://www.salesforce.com/company/legal/agreements/) If you have questions or feedback about this Beta Service, contact the Data 360 Connector team at [datacloud-connectors-beta@salesforce.com.](mailto:datacloud-connectors-beta@salesforce.com)

Before you begin:

- Review [IP addresses](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_ip_address_allowlist.htm&type=5) to make sure that the SingleStore connection has the necessary access.

1.  In Data Cloud, click **Setup**, and select **Data Cloud Setup**.

2.  Under Configuration, select **Connectors**.

3.  On the Source tab, select **SingleStore** and click **Next**.

4.  Enter a connection name, connection API name, and provide the authentication and connection details.

    1.  In Authentication Details, enter your SingleStore username and password.

    2.  In Connection Details, enter the host name in Connection URL in this format: {subdomain}.{awsregion}.svc.singlestore.com. For example, svc-3482219c-a389-4079-b18b-d50662524e8a-shared-dml.aws-virginia-6.svc.singlestore.com.

    3.  In Database, enter the SingleStore database that you want to connect to Data Cloud.

    4.  In Port, enter the port.

5.  To review your configuration, click **Test Configuration**.

6.  Click **Save**.

After the connector details are accepted, the connection is created and ready to use. It’s listed under Connectors.

## Next Step

- [Create a SingleStore Data Stream (Beta)](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-singlestore-data-stream.md)
