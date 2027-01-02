---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e009b2c37eff7adf45e7361da539ae91519f66e2c60d7648229d2888bb98e8bf
title: Metadata Type Limits
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/guides/introduction/meta-metadata-type-limits.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/guide/meta-metadata-type-limits.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8352ca716cfb075e1f39dc1274b77880838a95e17050f64d29ffaad80f17b57d
products:
  - Salesforce Platform
---

# Metadata Type Limits

Certain metadata types have deploy and retrieve limits. Limits apply to each individual deploy or retrieve transaction, and there are daily limits for specific metadata types.

The individual deploy and retrieve limits represent the maximum count that a metadata type may be deployed or retrieved in a single package zip. Daily deploy and retrieve limits apply to individual org usage within a 24-hour period.

Metadata Deploy Limits

- Individual Metadata Deploy: 50
- Daily Metadata Deploys: 100

Metadata Retrieve Limits

- Individual Metadata Retrieve: 100
- Daily Metadata Retrievals: 200

Deploy and Retrieve Metadata Limits apply to:

- AIAuthoringBundle
- AnalyticsDashboard
- AnalyticsVisualization
- AnalyticsWorkspace
