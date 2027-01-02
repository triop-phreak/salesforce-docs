---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 04944a3019078e6b44687046afd16dcce9a09d45c739f07d336c601e112916b1
title: Set Up an Acumatica Connection (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/acumatica/c360-a-set-up-acumatica-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-acumatica-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 02c9761b3c81dd161ec1a46bc8252237a2be10424161f4839c6d353b6cdd0bff
products:
  - Data 360
---
# Set Up an Acumatica Connection (Beta)

Set up the Acumatica connection to start the flow of data into Data 360.

**note:** This feature is a Beta Service. A customer may opt to try a Beta Service in its sole discretion. Any use of the Beta Service is subject to the applicable Beta Services Terms provided at [Agreements and Terms.](https://www.salesforce.com/company/legal/agreements/) If you have questions or feedback about this Beta Service, contact the Data 360 Connector team at [datacloud-connectors-beta@salesforce.com.](mailto:datacloud-connectors-beta@salesforce.com)

| User Permissions Needed |                                                             |
| ----------------------- | ----------------------------------------------------------- |
| To create a connection: | System Admin profile or Data Cloud Architect permission set |

Before you begin:

- Enable the Beta connector through the feature manager. See [Enable Data 360 Features](https://help.salesforce.com/s/articleView?id=data.c360_a_feature_manager.htm&type=5).
- Verify your admin has enabled firewalls on the system you want Data 360 to connect to by including these [IP addresses](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_ip_address_allowlist.htm&type=5) to your allowlists.
- Set up [OAuth based authentication](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_oauth_openid.htm&type=5) with OpenId.
- Create external and named credentials.

1.  In Data Cloud, click **Setup**, and select **Data Cloud Setup**.

2.  Under External Integrations, select **Other Connectors**.

3.  Click **New**.

4.  On the Source tab, select **Acumatica** and click **Next**.

5.  Enter a connection name and connection API name.

6.  For Authentication Details, select the **Authentication Method** that you want to use from the dropdown.

    1.  For Basic Authentication, enter the username and password to authenticate the user. For the SSL Server Certificate, enter the certificate string or upload the string as a .pem file.

    2.  For Named Credential authentication, select a **Named Credential**, and enter the SSL server certificate as a string or upload the string as a .pem file.

7.  For Connection Details, provide the following parameters.

    1.  For Connection URL, enter the URL ending with acumatica.com.

    2.  For Schema, select OData or REST from the dropdown. If you select OData, optionally, enter the user's org name as the Company Name.

    3.  Optionally, for Endpoint Version, enter the API version. The detault is 17.200.001, but it can be changed.

    4.  Optionally, enter the Endpoint Name.

8.  To review your configuration, click **Test Connection**.

9.  Click **Save**.

After the connector details are accepted, the connection is created and listed under Connectors. You can now create data streams.

## Next Step

- [Create an Acumatica Data Stream (Beta)](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-acumatica-data-stream.md)
