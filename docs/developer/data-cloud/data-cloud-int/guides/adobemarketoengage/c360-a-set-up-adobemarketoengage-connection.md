---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 102546c9bc7f4dd7529ed39f98766430dd8bbcdd71921fcdd28d6db09d6982fb
title: Set Up an Adobe Marketo Engage Connection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/adobemarketoengage/c360-a-set-up-adobemarketoengage-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-adobemarketoengage-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f0828e0b7f5ad2209d53ad85d5f2c470028b9acbd1fa3aaae8b30bbdd186305b
products:
  - Data 360
---
# Set Up an Adobe Marketo Engage Connection

Create a connection to ingest marketing data from Adobe Marketo Engage into Data 360.

| User Permissions Needed |                                                             |
| ----------------------- | ----------------------------------------------------------- |
| To create a connection: | System Admin profile or Data Cloud Architect permission set |

Before you begin:

- Make sure the Adobe Marketo Engage connector is enabled. For more information, see [Enable Data 360 Features](https://help.salesforce.com/s/articleView?id=data.c360_a_feature_manager.htm&type=5)
- Review [IP addresses](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_ip_address_allowlist.htm&type=5) to make sure the Adobe Marketo Engage connection has the necessary access.
- You will need a Marketo service’s Client ID, Client Secret, and your Customer Service Endpoint for authentication. Ask your Marketo administrator or locate the credentials and endpoint in Marketo.

**note:** When using the Adobe Marketo Engage connector, keep these considerations in mind. The Adobe Marketo Engage connector is subject to Marketo Engage API quotas and rate limits. For more information, see the [REST API](https://developers.marketo.com/rest-api/)on the Adobe Marketo Engage connector documentation site.

1.  In Data Cloud, click **Setup**, and select **Data Cloud Setup**.

2.  Under External Integrations, select **Connectors**.

3.  On the Source tab, select **Adobe Marketo Engage** and click **Next**.

4.  Enter a connection name, connection API name, and provide the authentication and connection details.

    1.  In Authentication Details enter the client ID and Client Secret.

    2.  (Optional) In Connection Details enter the Start Date and Time and the End Date and Time.

    3.  Enter your endpoint in the Customer Service Endpoint field.

5.  To review your configuration, click Test Configuration.

6.  Click Save.

7.  If you’re using a Google, LinkedIn, Meta, or Amazon Ads activation target, map each data model attribute to its partner field.

After the connector details are accepted, the connection is created and ready to use. It’s listed under Connectors.

A Data Aware Specialist can now create data streams.

## Next Step

- [Create an Adobe Marketo Engage Data Stream](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-adobemarketoengage-data-stream.md)
