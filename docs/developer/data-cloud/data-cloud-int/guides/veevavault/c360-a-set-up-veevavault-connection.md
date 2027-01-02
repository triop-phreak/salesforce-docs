---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9da3168967b940bb5fce020bdb83f82b6b1f534a4d6e083af7fbdebcab127f3d
title: Set Up a Veeva Vault Connection (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/veevavault/c360-a-set-up-veevavault-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-veevavault-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c4b7e8431081202459d4b52e827b460b2fe2386c1f339e762b1d2012dca56a54
products:
  - Data 360
---
# Set Up a Veeva Vault Connection (Beta)

Create a connection to ingest data from Veeva Vault into Data 360.

| User Permissions Needed |                                                             |
| ----------------------- | ----------------------------------------------------------- |
| To create a connection: | System Admin profile or Data Cloud Architect permission set |

**note:** This feature is a Beta Service. A customer may opt to try a Beta Service in its sole discretion. Any use of the Beta Service is subject to the applicable Beta Services Terms provided at [Agreements and Terms.](https://www.salesforce.com/company/legal/agreements/) If you have questions or feedback about this Beta Service, contact the Data 360 Connector team at [datacloud-connectors-beta@salesforce.com.](mailto:datacloud-connectors-beta@salesforce.com)

Before you begin:

- Make sure that the Veeva Vault connector is enabled. See [Enable Data 360 Features](https://help.salesforce.com/s/articleView?id=data.c360_a_feature_manager.htm&type=5).
- Review [IP addresses](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_ip_address_allowlist.htm&type=5) to make sure that the Veeva Vault connection has the necessary access.

1.  In Data Cloud, click **Setup**, and select **Data Cloud Setup**.

2.  Under Configuration, select **Connectors**.

3.  On the Source tab, select **Veeva Vault** and click **Next**.

4.  Enter a connection name, connection API name, and provide the authentication and connection details.

    1.  In Authentication Details, enter the username and password.

    2.  In Connection Details, provide the connection URL ending in this format: .veevavault.com.

5.  To review your configuration, click **Test Configuration**.

6.  Click **Save**.

After the connector details are accepted, the connection is created and ready to use. It’s listed under Connectors.

A Data Aware Specialist can now create data streams.

## Next Step

- [Create a VeevaVault Data Stream (Beta)](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-veevavault-data-stream.md)
