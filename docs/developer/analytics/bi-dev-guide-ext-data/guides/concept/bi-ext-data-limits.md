---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3236f98e5be5ad1abdee204b9d229bfcd6d44b3e33c7079ec5bd07e730de4001
title: External Data API Limits
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi-dev-guide-ext-data/guides/concept/bi-ext-data-limits.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-ext-data/guide/bi-ext-data-limits.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aeb9e84d4ff992625df1365e18646f1454cc42f77d331b620bb0d55e9048cd91
products:
  - CRM Analytics
---

# External Data API Limits

When working with the External Data API, consider the following limits, in addition to the general CRM Analytics limits.

| Value                                                                                        | Limit                                     |
| -------------------------------------------------------------------------------------------- | ----------------------------------------- |
| Maximum file size per external data uploads                                                  | 40 GB                                     |
| Maximum file size for all external data uploads in a rolling 24-hour period                  | 50 GB                                     |
| Maximum number of external data jobs per dataset that can be run in a rolling 24-hour period | 50                                        |
| Maximum number of characters in a field                                                      | 32,000                                    |
| Maximum number of fields in a record                                                         | 5,000 (including up to 1,000 date fields) |
| Maximum number of characters for all fields in a record                                      | 400,000                                   |

For more information on limits for all supported editions, see External Data Limits in [CRM Analytics Limits](https://help.salesforce.com/s/articleView?id=analytics.bi_limits.htm&type=5).
