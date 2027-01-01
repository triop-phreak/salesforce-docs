---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 00dd406067362cd2cc44b27a430ec891cc3c49966d97e511b6efd60abb7e59e4
title: Ingest Data from Multiple Ad Accounts with One Pipeline
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_mc_mi_multi_account_ingestion.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_mc_mi_multi_account_ingestion.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8b8fe0b95327053df31994aff0221d47382c060c544fba25f188241c44acb8f7
description: For Google Ads and Meta Ads, authenticate once and select multiple ad accounts to include in a single data pipeline. Instead of creating and authenticating a separate pipeline for each account, manage your accounts together and monitor processing results in one place.
products:
  - Cross Cloud
release: "264"
---
# Ingest Data from Multiple Ad Accounts with One Pipeline

For Google Ads and Meta Ads, authenticate once and select multiple ad accounts to include in a single data pipeline. Instead of creating and authenticating a separate pipeline for each account, manage your accounts together and monitor processing results in one place.

![Connected ad accounts on the Accounts tab of a Google Ads data pipeline, with the date added and connection status for each account.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/rn_mc_mi_multi_ad_account.jpg)

**Where:** This change applies to Marketing Intelligence.

**How:** When creating a Google Ads or Meta Ads data pipeline, authenticate with the vendor and select the ad accounts to include. To add or remove accounts after deployment, use the **Accounts** tab on the pipeline record page.

#### See Also

- [_Salesforce Help_: Create Data Pipelines With Third-Party Vendors](https://help.salesforce.com/s/articleView?id=mktg.mc_mi_pipelines_api_connectors.htm&language=en_US)
- [_Salesforce Help_: Manage Accounts on a Data Pipeline](https://help.salesforce.com/s/articleView?id=mktg.mc_mi_manage_accounts.htm&language=en_US)
- [_Salesforce Help_: Monitor Data Pipeline Health](https://help.salesforce.com/s/articleView?id=mktg.mc_mi_pipeline_metadata_logs.htm&language=en_US)