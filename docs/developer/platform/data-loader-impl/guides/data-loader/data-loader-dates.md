---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 458ec28e9e338a7068b3ea18abd7478949dfbfb22d857356ee786d175c091ab2
title: Data Import Dates
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/data-loader-impl/guides/data-loader/data-loader-dates.md
canonical_url: https://developer.salesforce.com/docs/platform/data-loader-impl/guide/data-loader-dates.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 902bc91b1a9c196dcc09dad30ac1550bea1c7d3f371dc181079e0ebf5c9154a4
products:
  - Salesforce Platform
---

# Data Import Dates

Limits for importing data with Data Loader.

The following limits apply to data imported using Data Loader.

Only dates within a certain range are valid. The earliest valid date is 1700-01-01T00:00:00Z GMT, or just after midnight on January 1, 1700. The latest valid date is 4000-12-31T00:00:00Z GMT, or just after midnight on December 31, 4000. These values are offset by your time zone. For example, in the Pacific time zone, the earliest valid date is 1699-12-31T16:00:00, or 4:00 PM on December 31, 1699.

When using Data Loader version 28.0 and later, the maximum field size for imported CSV files is 32,000 characters.

