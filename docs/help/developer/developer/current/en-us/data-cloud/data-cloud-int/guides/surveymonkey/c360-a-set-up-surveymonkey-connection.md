---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 17f178fc69c0bb53e886cd5ed8e4cf51b5a6bd0e0ce5be7f1f5831e32217fd83
title: Set Up a SurveyMonkey Connection (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/surveymonkey/c360-a-set-up-surveymonkey-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-surveymonkey-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c233f47c5fdf4630ae553604ad4e845bfdace8bd7e48f44be4e99b01a98b4614
products:
  - Data 360
---
# Set Up a SurveyMonkey Connection (Beta)

Set up the SurveyMonkey connection to start the flow of data into Data 360.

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

4.  On the Source tab, select **SurveyMonkey** and click **Next**.

5.  Enter a connection name, connection API name, and provide the authentication and connection details.

6.  For the Authentication Details, enter the access token.

7.  For the Connection Details, provide the URL in https format: api.surveymonkey.com , api.eu.surveymonkey.com or api.surveymonkey.ca

8.  To review your configuration, click **Test Connection**.

9.  Click **Save**.

After the connector details are accepted, the connection is created and listed under Connectors. You can now create data streams.

## Next Step

- [Create a SurveyMonkey Data Stream (Beta)](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-surveymonkey-data-stream.md)
