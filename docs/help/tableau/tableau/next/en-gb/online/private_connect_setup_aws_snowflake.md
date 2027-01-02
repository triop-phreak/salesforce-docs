---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 20d5a1d60495ba23c55d67947e4732aaefa134b1bed028b16820e79438f9ec7d
title: Outbound Private Connect for Snowflake
collection: tableau
version: next
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/next/en-gb/online/private_connect_setup_aws_snowflake.md
canonical_url: https://help.tableau.com/v0.0/online/en-gb/private_connect_setup_aws_snowflake.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cd604a3b93451dd4de774eb94f6d6b7a04b3fdf9d92733445cf1e74279a683c5
description: Set up a private connection for Snowflake in Tableau Cloud.
products:
  - Tableau Cloud
---
[Skip to main content](#main-content)

# Outbound Private Connect for Snowflake

This topic covers setup information specific to the data provider. General information on setting up a private connection is in [Outbound Private Connect](https://help.tableau.com/v0.0/online/en-gb/private_connect_setup_overview.htm), and information on setting up the Tableau Cloud endpoint is in [Outbound Private Connection Setup: Tableau Cloud](https://help.tableau.com/v0.0/online/en-gb/private_connect_setup_tableau_cloud.htm).

## Prerequisites

- Your Snowflake edition is Business Critical Edition.
- Your Snowflake account has at least one warehouse.
- If you use OAuth, use an external OAuth provider instead of Snowflake OAuth. For more information on using an external OAuth provider with Snowflake, see [External OAuth for Snowflake.](https://help.tableau.com/current/pro/desktop/en-gb/snowflake_oauth_idp.htm)
- Optional, but convenient: You have access to a Snowflake account administrator user to execute the Snowflake [SYSTEM$GET\_PRIVATELINK\_CONFIG function](https://docs.snowflake.com/en/sql-reference/functions/system_get_privatelink_config). If you don't, you can get the information from Snowflake support when needed.

## Tableau Cloud Information for the Data Provider

Snowflake support needs the IAM ARN to enable PrivateLink.

To get the IAM ARN:

1. Log in to Tableau Cloud Manager (TCM).
2. Go to Settings.
3. Select the Private Connect tab.
4. Expand IAM Regions and ARNs.
5. Find the region for your Tableau Cloud site.
6. In the Actions menu (...), select Copy IAM ARN.

After you have the IAM ARN, open a Snowflake support case. Ask for PrivateLink to be enabled, and provide them with the IAM ARN to allow connections.

## Data Provider Information for Tableau Cloud

As a Snowflake account administrator, invoke the [SYSTEM$GET\_PRIVATELINK\_CONFIG function](https://docs.snowflake.com/en/sql-reference/functions/system_get_privatelink_config) and get these values from the output:

- privatelink-vpce-id
- privatelink-account-url

If you don't have access to a Snowflake account administrator account, use your Snowflake support case and ask for the values of **privatelink-vpce-id** and **privatelink-account-url**.

After you have the values, enter them in the Tableau Cloud Create Private Connection dialog:

- Enter the value of **privatelink-vpce-id** in the Endpoint Service Name field.
- Enter the value of **privatelink-account-url** in the Custom Address field.