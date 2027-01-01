---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c84a83c1ec29c0147435d88c2f5175cefb7ecd8def0055a5e28966aa55bd3b58
title: Use the Snowflake Zero-Copy V2 Connector for Enhanced Data Sharing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_cdp_2026_summer_snowflake_v2.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_summer_snowflake_v2.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ee7f2af0dd478c5de1e01c3113f31c7665e02e281c5fc05e015f04d6b8996a16
description: Share data with Snowflake using the Snowflake zero-copy V2 connector. Authenticate with OIDC and act on change data with streams and tasks. Create a data share and a Snowflake V2 data share target, link them, and query your data as a mounted Snowflake database without duplicating it.
products:
  - Cross Cloud
release: "262"
---
# Use the Snowflake Zero-Copy V2 Connector for Enhanced Data Sharing

Share data with Snowflake using the Snowflake zero-copy V2 connector. Authenticate with OIDC and act on change data with streams and tasks. Create a data share and a Snowflake V2 data share target, link them, and query your data as a mounted Snowflake database without duplicating it.

**Where:** This change applies to Data 360 Developer, Enterprise, Performance, and Unlimited editions. This change isn’t available in Government Cloud.

**When:** This functionality is available in sandbox and production environments on a rolling basis starting in August 2026.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/images/icon_important.png)

Important You can’t create a legacy Snowflake data share target. Migrate existing data shares that use a legacy Snowflake data share target to a Snowflake V2 data share target. Verify the connection and make sure that data shares linked to the Snowflake V2 data share target work before you unlink them from the legacy Snowflake data share target. Downstream pipelines and dashboards then keep receiving data without interruption.

#### See Also

- [_Salesforce Help_: Share Data with Snowflake V2](https://help.salesforce.com/s/articleView?id=data.c360_a_access_data_from_snowflakev2.htm&type=5&language=en_US)
- [_Salesforce Help_: Migrate Data Shares with Legacy Snowflake Data Share Target](https://help.salesforce.com/s/articleView?id=data.c360_a_migrate_data_shares_legacy_snowflake.htm&type=5&language=en_US)