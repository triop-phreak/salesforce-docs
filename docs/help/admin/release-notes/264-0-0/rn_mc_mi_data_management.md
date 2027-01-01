---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4be0e0a78af3db2f346e2e94b4b7b9b2ed98a9e32a2befa70724fd20f91496e8
title: Data Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_mc_mi_data_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_mc_mi_data_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5553102224343d18a9c2f783a6c6d9fadcdff9af84e9f006de9f7df238a5ebeb
description: Gain more control over your marketing data with expanded ingestion options, automated historical backfill, stronger health monitoring, and faster validation tools. These updates help you connect more sources, keep data current, spot pipeline issues earlier, and confirm that ingested data is ready for reporting.
products:
  - Cross Cloud
release: "264"
---
# Data Management

Gain more control over your marketing data with expanded ingestion options, automated historical backfill, stronger health monitoring, and faster validation tools. These updates help you connect more sources, keep data current, spot pipeline issues earlier, and confirm that ingested data is ready for reporting.

- **[Backfill up to a Year of Historical Data from API Connectors](https://help.salesforce.com/s/articleView?id=release-notes.rn_mc_mi_one_year_data_backfill.htm&release=264.0.0&type=5)**  
    For supported API connectors, ingest up to one year of continuous historical data per request without managing repeated 30-day retrievals. Automated backfill manages data chunking and provider rate limits in the background, helping prepare data for year-over-year analysis and machine learning models. Available date ranges vary by provider.
- **[Review Recent Pipeline Run Success Rates](https://help.salesforce.com/s/articleView?id=release-notes.rn_mc_mi_last_thirty_runs_column.htm&release=264.0.0&type=5)**  
    The new Last 30 Runs column shows how many of a pipeline’s last 30 runs completed successfully. Use this broader view to identify intermittent failures that can affect data freshness, even when the latest run succeeds. Open the failure details to review and reprocess failed runs.
- **[Identify Expired Authentication Tokens in Connection Management](https://help.salesforce.com/s/articleView?id=release-notes.rn_mc_mi_expired_tokens.htm&release=264.0.0&type=5)**  
    View the authentication and health status of Marketing Intelligence data source connections in one place. Identify expired tokens and affected pipelines, and reauthenticate connections without rebuilding them.
- **[Validate Ingested Data Faster with Pivot Tables](https://help.salesforce.com/s/articleView?id=release-notes.rn_mc_mi_pivot_tables.htm&release=264.0.0&type=5)**  
    Explore raw values and validate ingestion results in a prefiltered pivot table opened from an existing data pipeline. Marketing Intelligence automatically creates the pivot table with data from the selected pipeline, reducing the need for spreadsheet workarounds.
- **[Find and Fix Marketing Naming Issues with Data Guardian (Beta)](https://help.salesforce.com/s/articleView?id=release-notes.rn_mc_mi_data_guardian.htm&release=264.0.0&type=5)**  
    Check campaign names, site identifiers, creative labels, and other marketing values against your naming standards. Data Guardian flags structural errors, invalid values, field mismatches, capitalization issues, and placeholders such as TBD or TEST. Review violations and confirm corrections. Agentforce applies confirmed corrections to Google Ads and Meta Ads campaign names on the next data refresh. For other sources, apply the suggested fixes in the source platform.
- **[Use Google Ads and Meta Ads in Government Cloud](https://help.salesforce.com/s/articleView?id=release-notes.rn_mc_mi_government_cloud_ads.htm&release=264.0.0&type=5)**  
    Google Ads, Google Ads Custom, Meta Ads, and Meta Ads Custom connectors are approved for Government Cloud. Use these connectors in Marketing Intelligence to bring paid media performance into a FedRAMP High Only org.
- **[Ingest Data from Multiple Ad Accounts with One Pipeline](https://help.salesforce.com/s/articleView?id=release-notes.rn_mc_mi_multi_account_ingestion.htm&release=264.0.0&type=5)**  
    For Google Ads and Meta Ads, authenticate once and select multiple ad accounts to include in a single data pipeline. Instead of creating and authenticating a separate pipeline for each account, manage your accounts together and monitor processing results in one place.