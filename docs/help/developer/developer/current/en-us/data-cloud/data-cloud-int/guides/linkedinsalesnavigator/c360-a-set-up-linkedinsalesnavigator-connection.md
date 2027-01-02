---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 650579ceae77f5b29334d643f08f885353f20bbd03e099a14d5d1c5d806b0569
title: Set Up the LinkedIn Sales Navigator Connector (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/linkedinsalesnavigator/c360-a-set-up-linkedinsalesnavigator-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-linkedinsalesnavigator-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 003e422b078b949fb0e914fd7850ddb4314e376ae0ce4161be2eac0ddca95abf
products:
  - Data 360
---
# Set Up the LinkedIn Sales Navigator Connector (Beta)

Set up the LinkedIn Sales Navigator Connector connection to start the flow of data into Data 360.

**note:** This feature is a Beta Service. A customer may opt to try a Beta Service in its sole discretion. Any use of the Beta Service is subject to the applicable Beta Services Terms provided at [Agreements and Terms.](https://www.salesforce.com/company/legal/agreements/) If you have questions or feedback about this Beta Service, contact the Data 360 Connector team at [datacloud-connectors-beta@salesforce.com.](mailto:datacloud-connectors-beta@salesforce.com)

| User Permissions Needed |                                                             |
| ----------------------- | ----------------------------------------------------------- |
| To create a connection: | System Admin profile or Data Cloud Architect permission set |

Before you begin:

- Enable the Beta connector through the feature manager. See [Enable Data 360 Features](https://help.salesforce.com/s/articleView?id=data.c360_a_feature_manager.htm&type=5).
- Verify your admin has enabled firewalls on the system you want Data 360 to connect to by including these [IP addresses](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_ip_address_allowlist.htm&type=5) to your allowlists.

1.  In Salesforce, click **Setup**, and select **Data Cloud Setup**.

2.  Under External Integrations, select **Other Connectors**.

3.  Click **New**.

4.  On the Source tab, select **LinkedIn Sales Navigator (Beta)** and click **Next**.

5.  Enter a connection name and connection API name, and provide the authentication details.

6.  For Authentication Details, select a **Named Credential** from the dropdown.

7.  To review your configuration, click **Test Connection**.

8.  Click **Save**.

After the connector details are accepted, the connection is created and listed under Connectors. You can now create data streams.

## Next Step

- [Create a LinkedIn Sales Navigator Connector Data Stream (Beta)](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-linkedinsalesnavigator-data-stream.md)
