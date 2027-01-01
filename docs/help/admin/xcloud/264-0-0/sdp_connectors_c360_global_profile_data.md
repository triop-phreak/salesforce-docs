---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: af1d613c59851087ec96b259ccc5475eda2a674a285dec7256129f77bf22dbce
title: Customer 360 Global Profile Data Connection (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sdp_connectors_c360_global_profile_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sdp_connectors_c360_global_profile_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6588de35ef85aa1b6f9977cf1a8ab286545db9d3084298c6db6c414c5566694d
description: Use the Customer 360 Global Profile Data connector to access global profile data from connected orgs, along with other Salesforce and remote data, for integration into Salesforce Data Pipelines.
products:
  - Cross Cloud
release: "264"
---
# Customer 360 Global Profile Data Connection (Beta)

Use the Customer 360 Global Profile Data connector to access global profile data from connected orgs, along with other Salesforce and remote data, for integration into Salesforce Data Pipelines.

## Create the Connection

1. On the Data Manager Connections tab, click **New Connection**.
2. Click the name of the connector, and click **Next**.
3. Enter the connector settings.
4. To validate your settings and attempt to connect to the source, click **Save & Test**. If the connection fails, Salesforce Data Pipelines shows possible reasons.

Before you can use this connector, connect a Salesforce org with Salesforce Data Pipelines as a data source in Customer 360 Data Manager. Create and load a data file from your connected data source into Customer 360 Data Manager for processing into global profiles. Then export the global profile data so that it can be pushed to Salesforce Data Pipelines.

Select one or more objects that you want to sync to Salesforce Data Pipelines. From this preview, you can view field attributes for all the files that you’re loading from the folder.

## Enable Customer 360 Global Profiles and Data

To set up Salesforce Data Pipelines to include Customer 360 global profiles and data, complete the following steps.

1. From Setup, enter Analytics in the Quick Find box, then select **Settings**.
2. Select **Enable Data Sync and Connections**.
3. Select **Create dashboards from Customer 360 Data Manager global profile data**.
4. Click **Save**.

All settings require a value, unless otherwise indicated.

 
| Connection Setting | Description |
| --- | --- |
| Connection Name | Identifies the connections. Use a convention that lets you easily distinguish between different connections. |
| Developer Name | API name for the connection. This name can’t include spaces. The API name is used in your recipes to reference data extracted through this connection. You can’t change the developer name after you create the connection. |
| Description | Description of the connection for internal use. |
| Master Symmetric Key | Salesforce uses this master symmetric key to enable client-side data encryption. |
| Secret Key | This Salesforce-managed secret access key is a read-only field. |
| Region Name | Region of your Salesforce service. This field is read-only. |
| Folder Path | Path to the folder that Salesforce connects to. This field is read-only. |
| AWS Access Key ID | A Salesforce-managed, read-only bucket access key ID. |

## Connector Considerations

Keep these behaviors in mind when working with this connector.

- Connected object names must start with a letter and contain only letters, digits, or underscores. Object names can’t end with an underscore.
- Only field names with combinations of alphanumeric, dot, underscore, or dash characters are supported. If a connector includes field names that contain other characters, such as spaces or brackets, the sync fails.
- The connector can sync up to 100 million rows or 50 GB per object, whichever limit is reached first.
- Disabling the connector on the Salesforce Data Pipelines Settings page removes the connection. You can disable the connector only if it isn’t in use.