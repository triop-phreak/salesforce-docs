---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 751a9e72a428ddabbdd2509329210b6284838b917199db1a64ddbaa4bb8b9ea3
title: Add a PNR for Snowflake on Amazon Web Services (AWS)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/privateconnect/c360-a-add-network-route-snowflake.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-add-network-route-snowflake.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a803037d508ba59f44b5216a17485b20783fc4349c674113024ccbceb04f9e6d
products:
  - Data 360
---
# Add a PNR for Snowflake on Amazon Web Services (AWS)

Connect your Snowflake data source and Data 360 tenant with a dedicated network connection by using Private Connect for Data 360. Create a single connection to a specific instance, even if you have multiple Data 360 instances. Before you set up a Snowflake federation connection or data share, create a Private Network Route (PNR).

## Prerequisites

**note:** Available in: **All Editions** supported by Data 360. See [Data 360 edition availability](https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&language=en_US&type=5).

| User Permissions Needed                |                                                                                                       |
| -------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| To create a Snowflake network route:   | Data 360 Architect permission set, Manage External Connections, or Customize Application permission |
| To administer a Snowflake environment: | Snowflake account administrator                                                                       |

**Limitations**

- The maximum number of private network routes (PNRs) for a particular Snowflake URL is limited to one per Data 360 functional domain (not per Data 360 org).
- To connect Data 360 to your Snowflake instance, add the virtual private cloud (VPC) endpoint ID to your organization's allowlist.

  Alternatively, you can add the internal IP address range 10.0.0.0/8 to your Snowflake network policy's allowlist. Only private networks use this reserved address range. For more information, see [Controlling network traffic with network policies](https://docs.snowflake.com/en/user-guide/network-policies) in the Snowflake documentation.

## Steps

1. From the **App Launcher**, select **Data 360**.
2. From **Setup**, select **Data Cloud Setup**.
3. From **Data Cloud Setup**, expand **Admin Tools** and select **Private Connect**.
4. Select **New**.

   When the maximum number of licensed private network routes is reached, the New button doesn't appear. To get more private network routes, speak with your Salesforce account representitve.

5. On the Add Private Network Route page, select the **Snowflake** tile.
6. In the Select a network panel, select **AWS** and then click **Add Private Network Route**.
7. On the Configure Snowflake Private Network Route page, enter a route name. Data 360 autopopulates the Route API name based on the route name.

   You can't change the route name after you save.

8. Optionally, in the **Description** field, enter a description to identify the connection.
9. In the **Account URL** field, enter the [Snowflake account URL](https://docs.snowflake.com/en/user-guide/admin-account-identifier).
10. In the **Virtual Private Cloud endpoint ID** field, enter the ID.

    To get the ID, use the SYSTEM\$GET_PRIVATELINK_CONFIG function. See the [Function and stored](https://docs.snowflake.com/en/sql-reference/functions/system_get_privatelink_config) procedure reference documentation.

11. Select **Save**.

## After You Finish

After the network provisioning is complete, create a Snowflake federated connection or data share. Provisioning can take some time. After Data 360 provisions the network route, update the Snowflake network policy. See [Update Your Snowflake Network Policy](https://help.salesforce.com/s/articleView?id=data.c360_a_private_connect_update_your_snowflake_network_policy.htm&type=5).
