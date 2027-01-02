---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e3c67d8ba8833ae5afc06227f21b16bcedcc3bfebe703571336e2098889e7ad8
title: Set Up a Snowflake Federation Connection for Private Connect
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/privateconnect/c360-a-set-up-a-snowflake-federation-connection-for-private-connect.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-a-snowflake-federation-connection-for-private-connect.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4107120165fadc1d99a935d67810afcd08ffad268725b51078ea7fb7e369b6f1
products:
  - Data 360
---
# Set Up a Snowflake Federation Connection for Private Connect

Set up a connection between Snowflake and Private Connect for Data 360 to access the data.

## Prerequisites

**note:** Available in: **All Editions** supported by Data 360. See [Data 360 edition availability](https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&language=en_US&type=5).

| User Permissions Needed                                         |                                              |
| --------------------------------------------------------------- | -------------------------------------------- |
| To create a Snowflake Data Federation connection in Data 360. | System admin profile OR Data 360 Architect |

Before you begin, configure a network route to create a connection to Snowflake.

## Steps

1. In Data 360, go to Data Cloud Setup.
2. Under External Integrations, select **Snowflake**.
3. Click **New**.
4. Enter a connection name and connection API name.
5. Click **Use Private Network Route**.
6. Select the private network route for the Snowflake instance. The list of routes are only for private network routes to Snowflake.
7. Enter the username for the Snowflake account.
8. Enter the private key details.
9. Click **Next**.
10. Select a database, and click **Save**.
