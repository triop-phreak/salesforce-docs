---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 02bf67b683538c79f31b967d11df904b90ba3881c55455482c702b130c050f30
title: Set Up an Oracle Fusion Cloud SCM Connection (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/oraclescm/c360-a-set-up-oraclescm-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-oraclescm-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c0deb214967f08acfed8500d019215178161b17e922106715e74c7dfaddaa92b
products:
  - Data 360
---
# Set Up an Oracle Fusion Cloud SCM Connection (Beta)

Set up the Oracle Fusion Cloud Supply Chain Management (SCM) connection to start the flow of data into Data 360.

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

4.  On the Source tab, select Oracle Fusion Cloud SCM and click **Next**.

5.  Enter a connection name and connection API name, and provide the authentication and connection details.

6.  For Username and Password, enter the Oracle Applications user credentials.

7.  For Connection URL, enter the URL for Fusion Applications Suite with Oracle Transactional Business Intelligence or Oracle Analytics Server, and not the URL of
    the Oracle Analytics application you're currently logged in to. Provide the URL in one of these formats:

    1. https://{subdomain1}.{subdomain2}.{subdomain3}.oraclecloud.com
    2. https://{subdomain1}.{subdomain2}.{subdomain3}.oraclepdemos.com

8.  To review your configuration, click **Test Connection**.

9.  Click **Save**.

After the connector details are accepted, the connection is created and listed under Connectors. You can now create data streams.

## Next Step

- [Create an Oracle Fusion Cloud SCM Data Stream (Beta)](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-oraclescm-data-stream.md)
