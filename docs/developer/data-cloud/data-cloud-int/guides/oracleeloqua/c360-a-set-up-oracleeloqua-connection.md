---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b788a9ff4ba006fa262f340ac25f2a8058c246f7aed2ba203611bbb9e3486e83
title: Set Up an Oracle Eloqua Connection (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/oracleeloqua/c360-a-set-up-oracleeloqua-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-oracleeloqua-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6e601c22cfd661c112b7a077e4c4c21f0a4ea8f2408513de1b58076a33ee64b7
products:
  - Data 360
---
# Set Up an Oracle Eloqua Connection (Beta)

Set up the Oracle Eloqua connection to start the flow of data into Data 360.

**note:** This feature is a Beta Service. A customer may opt to try a Beta Service in its sole discretion. Any use of the Beta Service is subject to the applicable Beta Services Terms provided at [Agreements and Terms.](https://www.salesforce.com/company/legal/agreements/) If you have questions or feedback about this Beta Service, contact the Data 360 Connector team at [datacloud-connectors-beta@salesforce.com.](mailto:datacloud-connectors-beta@salesforce.com)

| User Permissions Needed |                                                             |
| ----------------------- | ----------------------------------------------------------- |
| To create a connection: | System Admin profile or Data Cloud Architect permission set |

Before you begin:

- Enable the Beta connector through the feature manager. See [Enable Data 360 Features](https://help.salesforce.com/s/articleView?id=data.c360_a_feature_manager.htm&type=5).
- Verify your admin has enabled firewalls on the system you want Data 360 to connect to by including these [IP addresses](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_ip_address_allowlist.htm&type=5) to your allowlists.

1.  In Data Cloud, click **Setup**, and select **Data Cloud Setup**.

2.  Under Configuration, select **Connectors**.

3.  Click **New**.

4.  On the Source tab, select Oracle Eloqua and click **Next**.

5.  Enter a connection name, connection API name, and provide the authentication and connection details.

6.  Enter your Company Name, User Name and Password.

7.  Enter a Start Date and Time.

8.  Enter a End Date and Time.

9.  To review your configuration, click **Test Connection**.

10. Click **Save**.

After the connector details are accepted, the connection is created and listed under Connectors. You can now create data streams.

## Next Step

- [Create an Oracle Eloqua Data Stream (Beta)](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-oracleeloqua-data-stream.md)
