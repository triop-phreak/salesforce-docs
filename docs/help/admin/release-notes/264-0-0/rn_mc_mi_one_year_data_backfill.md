---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 13090218547166533c3b19c667ca3e9a345bb9b54c4927952a5e30be60e924d3
title: Backfill up to a Year of Historical Data from API Connectors
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_mc_mi_one_year_data_backfill.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_mc_mi_one_year_data_backfill.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4f246d26662356927aaeafa6e943e86ceb96413ae1911f471190bbd8f79061df
description: For supported API connectors, ingest up to one year of continuous historical data per request without managing repeated 30-day retrievals. Automated backfill manages data chunking and provider rate limits in the background, helping prepare data for year-over-year analysis and machine learning models. Available date ranges vary by provider.
products:
  - Cross Cloud
release: "264"
---
# Backfill up to a Year of Historical Data from API Connectors

For supported API connectors, ingest up to one year of continuous historical data per request without managing repeated 30-day retrievals. Automated backfill manages data chunking and provider rate limits in the background, helping prepare data for year-over-year analysis and machine learning models. Available date ranges vary by provider.

**How:** In Marketing Intelligence, on the Data Management tab, locate the data pipeline row. From the dropdown menu, click **Reprocess**, and then select the date range.

![Showing the date range selection for up to one year](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/rn_mc_mi_historical_data.jpg)

#### See Also

- [_Salesforce Help_: Third Party API Connectors for Marketing Intelligence](https://help.salesforce.com/s/articleView?id=mktg.mc_mi_api_list.htm&language=en_US)