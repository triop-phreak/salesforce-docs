---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ce631ec3f8983bf070bc6387c8a88ef91c83649ccc496e747a9576a6aa154484
title: Connect Data 360 to Google BigQuery with a Private Network Route
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_cdp_2026_winter_connect_data_360_to_google_bigquery_with_a_private_network_route.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_winter_connect_data_360_to_google_bigquery_with_a_private_network_route.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ca495fa97f9a2402342f08bec9a9ce5945927d2fcb7cd84fc3d9d634f791b581
description: Use Private Connect Multicloud for Data 360 to establish a secure, private connection to your Google BigQuery instance. Data never enters the public internet; it stays on the private network route you create.
products:
  - Cross Cloud
release: "264"
---
# Connect Data 360 to Google BigQuery with a Private Network Route

Use Private Connect Multicloud for Data 360 to establish a secure, private connection to your Google BigQuery instance. Data never enters the public internet; it stays on the private network route you create.

**Where**: This change applies to Data Cloud in editions that support Data 360.

**When**: Salesforce-Managed Private Network Route for Google BigQuery is Generally Available starting in October 2026.

**Who**: To set up a Salesforce-managed private network route, you need the Data Cloud Architect permission set and the Manage External Connections or Customize App user permission.

**How**: From **Data Cloud Setup**, go to **Admin Tools**, select **Private Connect**, and click **New**. Select the Google BigQuery tile, enter your connection and authentication information, and click **Save**. Salesforce provisions the private endpoints in approximately 10 minutes.