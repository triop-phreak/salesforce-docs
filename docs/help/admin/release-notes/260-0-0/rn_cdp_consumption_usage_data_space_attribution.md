---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ed2d5fcdd4999b92ed68dbe97b85c9720e4403c2b5d3be3ecf3f694bf5080763
title: Filter Credit Consumption by Data Space
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_cdp_consumption_usage_data_space_attribution.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_consumption_usage_data_space_attribution.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 03e03143416c4061cecfc367168b269e7e9154cf4146abd0b343e6ad0b485819
description: Data 360 reportable resource references now contain data about which data space a billable event occurred in so you can filter and group reports to break down usage by data space.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Filter Credit Consumption by Data Space

Data 360 reportable resource references now contain data about which data space a billable event occurred in so you can filter and group reports to break down usage by data space.

Data 360 reportable resource references now contain data about which data space a billable event occurred in, allowing you to filter and group reports to break down usage by data space.

**Where:** This change applies to Data 360 in Enterprise, Performance, and Unlimited editions.

**When:** This change rolls out in January 2026.

**How:** The Data Space API field in the TenantUsageAttrDetail DLO captures the data space name. Build a report on the TenantEnrichedUsageEvent data lake object (DLO). You don’t consume credits when querying or reporting on these DLOs.

Data is available starting on the date the data space attribute was added to your org. Usage before that date can’t be broken down by data space.

#### See Also

- [_Salesforce Help_: Example: Create a Report on Usage by Data Space Using Our DLOs](https://help.salesforce.com/s/articleView?id=xcloud.wallet_custom_report_dcr_dataspace_join.htm&language=en_US)
- [_Salesforce Help_: Data Cloud Reportable Resource Type References](https://help.salesforce.com/s/articleView?id=data.c360_a_data_usage_resource_references.htm&language=en_US)