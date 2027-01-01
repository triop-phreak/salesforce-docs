---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0b824945fc3ebfff645da4ca31a8e8eb4c7b91ea3534c71583ca847f45c129cc
title: Use the Snowflake Zero-Copy V2 Connector for Enhanced Data Sharing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_cdp_2026_summer_snowflake_v2.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_summer_snowflake_v2.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 71b3fe00d6cf4be5aebfad63e57588b13d752453dc8381fe89b687f62504735f
description: Share data with Snowflake using the Snowflake zero-copy V2 connector. Authenticate with OIDC and act on change data with streams and tasks. Create a data share and a Snowflake V2 data share target, link them, and query your data as a mounted Snowflake database without duplicating it. Previously, Data 360 used username and password-based OAuth through the legacy Snowflake data share target.
products:
  - Cross Cloud
release: "264"
---
# Use the Snowflake Zero-Copy V2 Connector for Enhanced Data Sharing

Share data with Snowflake using the Snowflake zero-copy V2 connector. Authenticate with OIDC and act on change data with streams and tasks. Create a data share and a Snowflake V2 data share target, link them, and query your data as a mounted Snowflake database without duplicating it. Previously, Data 360 used username and password-based OAuth through the legacy Snowflake data share target.

**Where:** This change applies to Data 360 Developer, Enterprise, Performance, and Unlimited editions. This change isn’t available in Government Cloud.

**When:** This functionality is available in sandbox and production environments on a rolling basis starting in August 2026.

**How:** In Data 360, create a data share and a Snowflake V2 data share target, then link them. In Snowflake, accept the share and query the data as a mounted database.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_important.png)

Important You can’t create a legacy Snowflake data share target. Migrate existing data shares that use a legacy Snowflake data share target to a Snowflake V2 data share target by October 31, 2026. Verify the connection and make sure that data shares linked to the Snowflake V2 data share target work before you unlink them from the legacy target. Downstream pipelines and dashboards then keep receiving data without interruption.

#### See Also

- [_Salesforce Help_: Share Data with Snowflake V2](https://help.salesforce.com/s/articleView?id=data.c360_a_access_data_from_snowflakev2.htm&type=5&language=en_US)
- [_Salesforce Help_: Migrate Data Shares with Legacy Snowflake Data Share Target](https://help.salesforce.com/s/articleView?id=data.c360_a_migrate_data_shares_legacy_snowflake.htm&type=5&language=en_US)