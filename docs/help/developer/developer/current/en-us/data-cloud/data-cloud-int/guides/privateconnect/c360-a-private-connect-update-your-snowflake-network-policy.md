---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e57a6f0e26f1e0606fe59249ea1a34c340e34b9e9c05628ce299b2d576f8ac02
title: Update Your Snowflake Network Policy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/privateconnect/c360-a-private-connect-update-your-snowflake-network-policy.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-private-connect-update-your-snowflake-network-policy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e0b5d38415b6397db714b21a460dd861355a32ceb531ddf3bf7f2abb1d8d06bb
products:
  - Data 360
---
# Update Your Snowflake Network Policy

To ensure access, modify your Snowflake network policy to include the Data 360 virtual private cloud (VPC) endpoint ID.

## Prerequisites

**note:** Available in: **All Editions** supported by Data 360. See [Data 360 edition availability](https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&language=en_US&type=5).

| User Permissions Needed               |                                                                                                        |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| To create a Snowflake network route   | Data 360 Architect permission set OR Manage External Connections or Customize Application permission |
| To administer a Snowflake environment | Snowflake account administrator                                                                        |

## Steps

1. To find your Data 360 VPC Endpoint ID and Data 360 DNS Name, go to the details page of the network route after it's provisioned.
2. (Data Federation) Create network rules based on their purpose and type of network identifier. Use `MODE=INGRESS TYPE=AWSVPCEID VALUE_LIST=('<VPCE-ID-value>')`. See [Create network rules](https://docs.snowflake.com/en/user-guide/network-policies#label-network-policy-network-rules) and [Incoming requests](https://docs.snowflake.com/en/user-guide/network-rules#incoming-requests).
3. (Data Federation) Create a network policy that contain the identifiers including the rule: `CREATE NETWORK POLICY policy_salesforce_vpce_only ALLOWED_NETWORK_RULE_LIST = ('allow_salesforce_vpce');`. See [Create a network policy](https://docs.snowflake.com/en/user-guide/network-policies#label-network-policy-create-policy) and [Interaction between allowed lists and blocked lists](https://docs.snowflake.com/en/user-guide/network-policies#interaction-between-allowed-lists-and-blocked-lists).
4. (Data Federation) Apply the policy to the user connecting from Salesforce for a Java Database Connectivity (JDBC) based connection using the private network route: `ALTER USER <salesforce_user> SET NETWORK_POLICY policy_salesforce_vpce_only;`
5. (Data Share) Apply the policy to the Security Integration for Data Share Target (DST) using the PrivateLink URL: `ALTER SECURITY INTEGRATION <my_security_integration> SET NETWORK_POLICY = <my_policy>;`. See [Create Security Integration](https://docs.snowflake.com/en/sql-reference/sql/create-security-integration).
