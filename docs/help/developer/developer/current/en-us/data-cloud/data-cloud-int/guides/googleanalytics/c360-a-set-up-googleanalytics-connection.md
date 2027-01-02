---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e73c21076f64918ea059dfa82ef0cab3be7217907c9b68c8efb345843d69059d
title: Set Up a Google Analytics Connection (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/googleanalytics/c360-a-set-up-googleanalytics-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-googleanalytics-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 158e82b4bd2b9e25138675578746a05e5b457201e38754b9ec93b4d1bc67085c
products:
  - Data 360
---
# Set Up a Google Analytics Connection (Beta)

Set up the Google Analytics connection to start the flow of data into Data 360.

**note:** This feature is a Beta Service. A customer may opt to try a Beta Service in its sole discretion. Any use of the Beta Service is subject to the applicable Beta Services Terms provided at [Agreements and Terms.](https://www.salesforce.com/company/legal/agreements/) If you have questions or feedback about this Beta Service, contact the Data 360 Connector team at [datacloud-connectors-beta@salesforce.com.](mailto:datacloud-connectors-beta@salesforce.com)

| User Permissions Needed |                                                             |
| ----------------------- | ----------------------------------------------------------- |
| To create a connection: | System Admin profile or Data Cloud Architect permission set |

Before you begin:

- Enable the Beta connector through the feature manager. See [Enable Data 360 Features](https://help.salesforce.com/s/articleView?id=data.c360_a_feature_manager.htm&type=5).
- Verify your admin has enabled firewalls on the system you want Data 360 to connect to by including these [IP addresses](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_ip_address_allowlist.htm&type=5) to your allowlists.
- [Create external and named credentials](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-googleanalytics-cred.md). This step includes the Google Cloud Console configuration, OAuth provider, and required scopes.

**note:** Steps and links that are outside of Salesforce content aren’t regularly updated and may not be accurate.

1.  In Data Cloud, click **Setup**, and select **Data Cloud Setup**.

2.  Under External Integrations, select **Other Connectors**.

3.  Click **New**.

4.  On the Source tab, select **Google Analytics** and click **Next**.

5.  Enter a connection name, connection API name, and provide the authentication and connection details.

    Learn more about the configuration details in [Google Analytic's documentation](https://developers.google.com/analytics/devguides/reporting/data/v1).

6.  For Authentication Details, select a Named Credential from the dropdown.

7.  For Connection Details, complete these fields.

    1.  Select either UniversalAnalytics or GoogleAnalytics4 from the schema dropdown. Note that UniversalAnalytics API is deprecated on Google's side with support ending mid-2023.

    2.  Optionally, enter a value for Profile if using the UniversalAnalytics schema. This value can be either the id or website URL for the Profile. If no value is added, all the returned profiles are used.

    3.  For the GoogleAnalytics4 schema, enter the Google Analytics property ID for the property that you want to ingest. A connection supports one property ID.

8.  To review your configuration, click **Test Connection**.

9.  Click **Save**.

After the connector details are accepted, the connection is created and listed under Connectors. You can now create data streams.

## Next Step

- [Create a Google Analytics Data Stream (Beta)](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-googleanalytics-data-stream.md)
