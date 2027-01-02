---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1e0695100dd15b336a39b782f07c3785adc747dece8c41413863c1bb6ee61bac
title: Set Up the Platform Events Connector (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/eventbusconnector/c360-a-set-up-eventbusconnector-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-eventbusconnector-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 52d736d288c829b24ac3bf411af8bbf04fe0708db0c6f85d4262eb2985c6e546
products:
  - Data 360
---
# Set Up the Platform Events Connector (Beta)

Set up the Platform Events Connector connection to start the flow of data into Data 360.

**note:** This feature is a Beta Service. A customer may opt to try a Beta Service in its sole discretion. Any use of the Beta Service is subject to the applicable Beta Services Terms provided at [Agreements and Terms.](https://www.salesforce.com/company/legal/agreements/) If you have questions or feedback about this Beta Service, contact the Data 360 Connector team at [datacloud-connectors-beta@salesforce.com.](mailto:datacloud-connectors-beta@salesforce.com)

| User Permissions Needed |                                                             |
| ----------------------- | ----------------------------------------------------------- |
| To create a connection: | System Admin profile or Data Cloud Architect permission set |

Before you begin:

- Enable the Beta connector by installing a Shield license or an Event Monitoring license, along with a Data Cloud license.
- Enable the Beta connector through the feature manager. See [Enable Data 360 Features](https://help.salesforce.com/s/articleView?id=data.c360_a_feature_manager.htm&type=5).

1.  In Salesforce, click **Setup**, and select **Data Cloud Setup**.

2.  Under External Integrations, select **Other Connectors**.

3.  Click **New**.

4.  On the Source tab, select **Salesforce Platform Events (Beta)** and click **Next**.

5.  Enter a connection name and connection API name.

6.  To review your configuration, click **Test Connection**.

7.  Click **Save**.

After the connector details are accepted, the connection is created and listed under Connectors. You can now create data streams.

## Next Step

- [Create a Platform Events Connector Data Stream (Beta)](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-eventbusconnector-data-stream.md)
