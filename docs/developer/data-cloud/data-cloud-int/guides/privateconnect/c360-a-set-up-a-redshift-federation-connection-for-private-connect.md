---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8038fae2137db3f05356e2f1e7f5329fd0701c60e0957e88d3d28b18a97f5e7f
title: Set Up a Redshift Federation Connection for Private Connect
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/privateconnect/c360-a-set-up-a-redshift-federation-connection-for-private-connect.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-a-redshift-federation-connection-for-private-connect.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a7a2be80e1fa10f4fdb28bd3d5bf3fd6b7bf89c21f06c0be2fc57b97f42f26fa
products:
  - Data 360
---
# Set Up a Redshift Federation Connection for Private Connect

Set up a connection between Redshift and Private Connect for Data 360 to access the data.

## Prerequisites

**note:** Available in: **All Editions** supported by Data 360. See [Data 360 edition availability](https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&language=en_US&type=5).

| User Permissions Needed                                           |                                              |
| ----------------------------------------------------------------- | -------------------------------------------- |
| To create an Amazon Redshift Federation connection in Data 360: | System admin profile OR Data 360 Architect |

Before you begin, verify that you have a configured Amazon Redshift or Redshift Serverless cluster and a private network route.

## Steps

1. In Data 360, go to Data Cloud Setup.
2. Under External Integrations, select **Other Connectors**.
3. Click **New**.
4. Under Source, select **Amazon Redshift** and click **Next**.
5. Enter a connection name and connection API name.
6. Click **Use Private Network Route**.
7. Select the private network route that you created. The list of routes is specifically for private routes to Redshift.
8. To review your configuration, click **Test Connection**.
9. Click **Save**.
