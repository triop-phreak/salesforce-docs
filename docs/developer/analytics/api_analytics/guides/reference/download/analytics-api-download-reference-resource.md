---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aa8a25a7838a6a53355eb1c5e27c1ab0a8fafe4c469ce7781ff89c5b28125dba
title: Analytics Download
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/api_analytics/guides/reference/download/analytics-api-download-reference-resource.md
canonical_url: https://developer.salesforce.com/docs/analytics/salesforce-analytics-rest-api/guide/analytics-api-download-reference-resource.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ed769ad5c5e1949e36bdc2270e7f9991fc64c4b5e024281ea953243f09a8c0a5
products:
  - CRM Analytics
---

# Analytics Download

Use the Analytics Download API to download images and PDFs of Analytics assets, including CRM Analytics dashboards and lenses and Lightning Experience dashboards and reports. The Analytics Download API is available in API version 55.0 and later.

**note:** To use the Analytics Download API, your org must have a CRM Analytics license. In addition, your org needs both Slack for Salesforce and CRM Analytics for Slack enabled. For more information, see [Enable Salesforce for Slack Integrations](https://help.salesforce.com/s/articleView?id=slack.slack_apps_enable.htm&type=5).

Resources for the Analytics Download API are available at `domain/analytics/download`. Downloads are requested via browser calls.

|Resource|Description|
|--------|-----------|
|[Analytics Download](https://developer.salesforce.com/docs/analytics/salesforce-analytics-rest-api/guide/analytics-api-download-reference-download.md) `domain/analytics/download/assetType/Id.downloadType`|When _downloadType_ has a value of `png`, downloads a `.png` image of the specified CRM Analytics dashboard or lens, or of the specified Lightning report or dashboard. When _downloadType_ has a value of `pdf`, downloads a `.pdf` file of the specified CRM Analytics dashboard or lens.|

