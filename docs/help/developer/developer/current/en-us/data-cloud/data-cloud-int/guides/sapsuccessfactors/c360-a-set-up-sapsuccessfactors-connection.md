---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cc1b2eb909a6c62c1771f40cd0dc9a17175887a94ec59ccac77463e0ea7cf0b9
title: Set Up an SAP SuccessFactors Connection (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/sapsuccessfactors/c360-a-set-up-sapsuccessfactors-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-sapsuccessfactors-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 260629184a7a2fab430627f3548c38a5745b7e0be16f3d0444aa1bf89c4c44bd
products:
  - Data 360
---
# Set Up an SAP SuccessFactors Connection (Beta)

Create a connection to ingest data from SAP SuccessFactors into Data 360.

| User Permissions Needed |                                                             |
| ----------------------- | ----------------------------------------------------------- |
| To create a connection: | System Admin profile or Data Cloud Architect permission set |

**note:** This feature is a Beta Service. A customer may opt to try a Beta Service in its sole discretion. Any use of the Beta Service is subject to the applicable Beta Services Terms provided at [Agreements and Terms.](https://www.salesforce.com/company/legal/agreements/) If you have questions or feedback about this Beta Service, contact the Data 360 Connector team at [datacloud-connectors-beta@salesforce.com.](mailto:datacloud-connectors-beta@salesforce.com)

Before you begin:

- Make sure the SAP SuccessFactors connector is enabled. [Enable Data 360 Features](https://help.salesforce.com/s/articleView?id=data.c360_a_feature_manager.htm&type=5)
- Review [IP addresses](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_ip_address_allowlist.htm&type=5) to make sure that the SAP SuccessFactors connection has the necessary access.

1.  In Data Cloud, click **Setup**, and select **Data Cloud Setup**.

2.  Under Configuration, select **Connectors**.

3.  On the Source tab, select **SAP SuccessFactors** and click **Next**.

4.  Enter a connection name, connection API name, and provide the authentication and connection details.

    1.  In Authentication Details enter your username and password.

    2.  In Connection Details enter the SAP SuccessFactors hostname, port, and Company ID.

5.  To review your configuration, click Test Configuration.

6.  Click Save.

After the connector details are accepted, the connection is created and ready to use. It’s listed under Connectors.

A Data Aware Specialist can now create data streams.

## Next Step

- [Create a SAP SuccessFactors Data Stream (Beta)](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-sapsuccessfactors-data-stream.md)
