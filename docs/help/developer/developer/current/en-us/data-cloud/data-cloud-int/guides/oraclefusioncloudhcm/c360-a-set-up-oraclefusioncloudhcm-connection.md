---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0ffc29b93ece56dd6639f0d76c001efc35311a48010968297d805453677e3943
title: Set Up an Oracle Fusion Cloud HCM Connection (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/oraclefusioncloudhcm/c360-a-set-up-oraclefusioncloudhcm-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-oraclefusioncloudhcm-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ef31fffa0586c15346571567717c2bcdd5f7c38ea8c686dd70284f3a0edb3d8e
products:
  - Data 360
---
# Set Up an Oracle Fusion Cloud HCM Connection (Beta)

Set up the Oracle Fusion Cloud Human Capital Management (HCM) connection to start the flow of data into Data 360.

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

4.  On the Source tab, select Oracle Fusion Cloud HCM and click **Next**.

5.  Enter a connection name and connection API name, and provide the authentication and connection details.

6.  For Username and Password, enter the Oracle Applications user credentials.

7.  For Connection URL, enter the URL for Fusion Applications Suite with Oracle Transactional Business Intelligence or Oracle Analytics Server, and not the URL of the Oracle Analytics application you're currently logged in to.

8.  To review your configuration, click **Test Connection**.

9.  Click **Save**.

After the connector details are accepted, the connection is created and listed under Connectors. You can now create data streams.

## Next Step

- [Create an Oracle Fusion Cloud HCM Data Stream (Beta)](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-oraclefusioncloudhcm-data-stream.md)
