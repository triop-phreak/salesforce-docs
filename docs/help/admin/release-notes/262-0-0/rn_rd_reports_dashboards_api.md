---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4d20400d2fd5831a1d2bf17c09f70737444c26d6bc3bbca35a61757b0773a59d
title: Reports and Dashboards REST API
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_rd_reports_dashboards_api.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_rd_reports_dashboards_api.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d0ad9c6956f435f88b5c83949ffbf8de64b9ee97aecc41b8770e6b6742706e7d
description: The Analytics Download API has new parameters for enhanced functionality.
products:
  - Cross Cloud
release: "262"
---
# Reports and Dashboards REST API

The Analytics Download API has new parameters for enhanced functionality.

## Changed Resources:

Four new parameters to use when downloading Analytics assets.

### Analytics Download

 
| Parameter | Description |
| --- | --- |
| includeData | Indicates whether to include data in the download (`true`) or not (`false`). |
| pageId | The page ID of the Lightning dashboard to download. |
| pageSize | The page size of the download. Valid values are: `A3`, `A4`, `LEGAL`, and `LETTER`. |
| savedViewId | The saved view ID of the Lightning dashboard to download. |

For more information, see the [Reports and Dashboards REST API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_analytics.meta/api_analytics/sforce_analytics_rest_api_intro.htm).