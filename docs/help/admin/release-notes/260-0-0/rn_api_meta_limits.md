---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c2823e4b26e9488f592c6ea99592ed1ab813d86dd335d80c9c8345398823682b
title: Metadata Deployments and Retrievals Have New Limits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_api_meta_limits.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_api_meta_limits.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6a70e52cd811eceef642c60b31a89a26d419d7923c6b6ce454b411e3fbbccf70
description: "To maintain predictable performance, we're now applying limits to the volume of metadata deployed and retrieved for four specific metadata types: AIAuthoringBundle, AnalyticsDashboard, AnalyticsWorkspace, and AnalyticsVisualization. These limits restrict the number of metadata components allowed within a single package zip file, and the total number of deployments or retrievals permitted within a 24-hour period."
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Metadata Deployments and Retrievals Have New Limits

To maintain predictable performance, we're now applying limits to the volume of metadata deployed and retrieved for four specific metadata types: AIAuthoringBundle, AnalyticsDashboard, AnalyticsWorkspace, and AnalyticsVisualization. These limits restrict the number of metadata components allowed within a single package zip file, and the total number of deployments or retrievals permitted within a 24-hour period.

**Where:** This change applies to all Salesforce editions.

#### See Also

- [_Metadata API Developer Guide_: Metadata Limits](https://developer.salesforce.com/docs/atlas.en-us.260.0.api_meta.meta/api_meta/meta_metadata_type_limits.htm)