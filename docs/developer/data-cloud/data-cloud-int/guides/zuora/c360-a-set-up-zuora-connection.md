---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c589cbe9bb31478f496f419b62cbc3db2ca82a23924ef75e10a0b77c344d3dea
title: Set Up a Zuora Connection (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/zuora/c360-a-set-up-zuora-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-zuora-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f0921f6a2777a1e140f76e76215752a0222708b731c3000681a97b82305e64d1
products:
  - Data 360
---
# Set Up a Zuora Connection (Beta)

Set up the {label} connection to start the flow of data into Data 360.

**note:** This feature is a Beta Service. A customer may opt to try a Beta Service in its sole discretion. Any use of the Beta Service is subject to the applicable Beta Services Terms provided at [Agreements and Terms.](https://www.salesforce.com/company/legal/agreements/) If you have questions or feedback about this Beta Service, contact the Data 360 Connector team at [datacloud-connectors-beta@salesforce.com.](mailto:datacloud-connectors-beta@salesforce.com)

| User Permissions Needed |                                                             |
| ----------------------- | ----------------------------------------------------------- |
| To create a connection: | System Admin profile or Data Cloud Architect permission set |

Before you begin:

- Enable the Beta connector through the feature manager. See [Enable Data 360 Features](https://help.salesforce.com/s/articleView?id=data.c360_a_feature_manager.htm&type=5).
- Verify your admin has enabled firewalls on the system you want Data 360 to connect to by including these [IP addresses](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_ip_address_allowlist.htm&type=5) to your allowlists.
- Set up [OAuth based authentication](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_oauth_openid.htm&type=5).
- Create external and named credentials.

1.  In Data Cloud, click **Setup**, and select **Data Cloud Setup**.

2.  Under External Integrations, select **Other Connectors**.

3.  Click **New**.

4.  On the Source tab, select **Zuora** and click **Next**.

5.  Enter a connection name and connection API name.

6.  In **Authentication Details**, select a named credential from the **Named Credential** dropdown menu.

7.  In **SSL Server Certificate**, enter the certificate string or upload a `.pem` file.

8.  In **Connection Details**, enter these optional inputs.
    1.  Select the tenant from the **Tenant** dropdown menu.

    2.  In **URL**, enter an HTTPS URL that ends with `*.bzuora.com`.

    3.  Select either **AQuA Data Export** or **Data Query** from the **Zuora Service** dropdown menu. For processing limitations, see [AQuA API Introduction](https://docs.zuora.com/en/zuora-platform/data/aggregate-query-api-aqua/aqua-api-introduction) or [Overview of Data Query](https://docs.zuora.com/en/zuora-platform/data/overview-of-data-query#concept-rdxhe0o6__title-1738).

    4.  In **Timeout**, enter the maximum time, in seconds, that the provider waits for a server response before timing out. The default is 60 seconds. Enter `0` to disable the timeout.

    5.  In **AsyncQueryTimeout**, enter the maximum time, in minutes, that the provider waits for an asynchronous query response.

9.  To review your configuration, click **Test Connection**.

10. Click **Save**.

After the connector details are accepted, the connection is created and listed under Connectors. You can now create data streams.

## Next Step

- [Create a Zuora Data Stream (Beta)](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-zuora-data-stream.md)
