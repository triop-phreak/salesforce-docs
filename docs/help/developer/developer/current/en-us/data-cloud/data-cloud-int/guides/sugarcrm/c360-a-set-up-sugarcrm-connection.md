---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1c49ee6936ca567373ff4df65459e3000c3778d859601afee1abfefe276cc84e
title: Set Up a SugarCRM Connection (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/sugarcrm/c360-a-set-up-sugarcrm-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-sugarcrm-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f996f0731af3e1a34b5d818e94d9891e940bcd4e3ee4223ca0ea5eecd19c71b5
products:
  - Data 360
---
# Set Up a SugarCRM Connection (Beta)

Set up the SugarCRM connection to start the flow of data into Data 360.

**note:** This feature is a Beta Service. A customer may opt to try a Beta Service in its sole discretion. Any use of the Beta Service is subject to the applicable Beta Services Terms provided at [Agreements and Terms.](https://www.salesforce.com/company/legal/agreements/) If you have questions or feedback about this Beta Service, contact the Data 360 Connector team at [datacloud-connectors-beta@salesforce.com.](mailto:datacloud-connectors-beta@salesforce.com)

| User Permissions Needed |                                                             |
| ----------------------- | ----------------------------------------------------------- |
| To create a connection: | System Admin profile or Data Cloud Architect permission set |

Before you begin:

- Enable the Beta connector through the feature manager. See [Enable Data 360 Features](https://help.salesforce.com/s/articleView?id=data.c360_a_feature_manager.htm&type=5).
- Verify your admin has enabled firewalls on the system you want Data 360 to connect to by including these [IP addresses](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_ip_address_allowlist.htm&type=5) to your allowlists.

1.  In Data Cloud, click **Setup**, and select **Data Cloud Setup**.

2.  Under External Integrations, select **Other Connectors**.

3.  Click **New**.

4.  On the Source tab, select **SugarCRM** and click **Next**.

5.  Enter a connection name and connection API name.

6.  For Authentication Details, enter a username and password to authenticate the user.

7.  For Connection Details, add a URL. For the URL, the expected format is: https://{subdomain}.sugarcrm.com. The subdomain can include multiple subdomains, separated by a period.

8.  To review your configuration, click **Test Connection**.

9.  Click **Save**.

After the connector details are accepted, the connection is created and listed under Connectors. You can now create data streams.

## Next Step

- [Create a SugarCRM Data Stream (Beta)](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-sugarcrm-data-stream.md)
