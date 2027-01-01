---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 14d551d197a7e5e4de3d299c493b9c89991d5e24f46808196b3b9ce051255c7e
title: Configure Separate Snowflake Accounts for Identity Boost Data Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_cdp_2027_winter_crc_separate_snowflake_accounts.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2027_winter_crc_separate_snowflake_accounts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c9f3511eddf82bf58a363d6d03e774066130164fdea4841fb025c875de404cb9
description: In Data 360, support distinct data-in and data-out flows for Identity Boost clean room collaborations. Use different Snowflake accounts to receive consumer data and store clean room output. Salesforce accesses the account you use to store clean room outputs.
products:
  - Cross Cloud
release: "264"
---
# Configure Separate Snowflake Accounts for Identity Boost Data Flows

In Data 360, support distinct data-in and data-out flows for Identity Boost clean room collaborations. Use different Snowflake accounts to receive consumer data and store clean room output. Salesforce accesses the account you use to store clean room outputs.

**Where:** This change applies to Data Cloud in Lightning Experience in Enterprise editions with an Ad Audiences license. Not available in Government Cloud.

**When:** This feature is available starting the week of December 7, 2026.

**How:** As a clean room provider, when you accept an Identity Boost invitation, configure separate Snowflake account URLs for receiving consumer data and storing the enriched results that Salesforce reads. Setup data now also includes the Snowflake Enrollment ID. Configure this ID to connect your Snowflake account to the consumer's Salesforce org.

#### See Also

- [_Salesforce Help_: Configure Snowflake Accounts for an Identity Boost Invitation](https://help.salesforce.com/s/articleView?id=data.c360_a_crc_configure_snowflake_trust_relationship.htm&type=5&language=en_US)