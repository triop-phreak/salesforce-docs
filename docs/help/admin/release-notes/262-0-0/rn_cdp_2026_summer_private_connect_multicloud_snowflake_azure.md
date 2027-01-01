---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8978ef5806a9df89f9d5ea512d637501c490d548181cad5841105f82596f1249
title: Connect Data 360 to Snowflake on Azure with a Salesforce-Managed Private Network Route
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_cdp_2026_summer_private_connect_multicloud_snowflake_azure.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_summer_private_connect_multicloud_snowflake_azure.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: acded4e9af2947bf8bd69d0b88b3875805bd18f627a388336da35dc96b4394db
description: Use Private Connect Multicloud for Data 360 to establish a secure, private connection between Data 360 and your Snowflake on Azure data source. Salesforce provisions and maintains the Azure private endpoints on your behalf—no AWS or Azure configuration required on your end. Each Snowflake URL supports one Data 360 tenant.
products:
  - Cross Cloud
release: "262"
---
# Connect Data 360 to Snowflake on Azure with a Salesforce-Managed Private Network Route

Use Private Connect Multicloud for Data 360 to establish a secure, private connection between Data 360 and your Snowflake on Azure data source. Salesforce provisions and maintains the Azure private endpoints on your behalf—no AWS or Azure configuration required on your end. Each Snowflake URL supports one Data 360 tenant.

**Where:** This change applies to Data Cloud in editions that support Data 360. See [Data 360 edition availability](https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&language=en_US&type=5).

**Who:** To set up a Salesforce-managed private network route, you need the Data Cloud Architect permission set and the Manage External Connections or Customize App permission.

**How:** From Data Cloud Setup, go to **Admin Tools** > **Private Connect**, and click **New**. Select the Snowflake tile, choose **Azure**, and then select **Salesforce-Managed**. Enter your Snowflake account URL and Azure Resource ID values, configure the internal stage settings if needed, and save. Salesforce provisions the Azure private endpoints in approximately 10 minutes.

#### See Also

- [_Salesforce Help_: Set Up a Salesforce-Managed Private Network Route for Snowflake on Azure](https://help.salesforce.com/s/articleView?id=data.c360_a_add_a_private_network_route_for_snowflake_on_azure_sf_managed.htm&language=en_US)