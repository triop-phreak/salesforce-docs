---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: db45c94194b679853d5e7d3a7d84a085a77f8cc1aa5626f4ae3fb730e6c4a4fc
title: NPSP Feature Telemetry
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/npsp_feature_telemetry.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.npsp_feature_telemetry.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 39a0f8abd80189e8f79bd9119e750c18324c50ce8658926731e6186090424e23
description: NPSP Feature Telemetry collects feature and usage metrics when customers use our products. This information provides Salesforce.org with valuable insight into how NPSP is used by our customers. We use this information to understand the level of usage, performance, and adoption of various NPSP features.
products:
  - Nonprofit
release: "264"
---
# NPSP Feature Telemetry

NPSP Feature Telemetry collects feature and usage metrics when customers use our products. This information provides Salesforce.org with valuable insight into how NPSP is used by our customers. We use this information to understand the level of usage, performance, and adoption of various NPSP features.

**No personally identifiable information is collected through NPSP Feature Telemetry**.

We use this data to compile metrics about feature enablement, component enablement, record counts, page load time, Apex code execution, and more.

We currently collect the following data points.

## System Settings

- Is the Household Account Model enabled
- Is Customizable Rollups enabled
- Is Automatic Payments enabled
- Is Default GAU enabled
- Is Advanced Mapping enabled
- Is Address Verification enabled
- Is Advanced Currency Management in use
- Is Gift Entry enabled
- Count of Non-English Languages in use
- Is Enhanced Recurring Donations enabled
- Is Payment Allocations enabled _(Payment Allocations is available for GEM users and isn't yet supported for use in other NPSP production orgs.)_

## Donations

- Count of all Recurring Donation related Opportunities
- Count of all Open-Ended Recurring Donation related Opportunities
- Count of Recurring Donations with at least one Opportunity where the amount differs from the Recurring Donation amount
- Count of all Recurring Donations
- Enhanced Recurring Donations upgrade status (recorded as a number indicating not upgraded, partially upgraded, or fully upgraded)
- Count of NPSP Data Import records attached to Batch Gift Entry batches within the last 30 days
- Count of NPSP Data Import records attached to Gift Entry batches within the last 30 days
- Count of Opportunities with Multiple Payments
- Maximum Number of Opportunities associated with a single Account

## System Performance

- Count of NPSP Data Import records created within the last 30 days
- Count of NPSP Error Log Records
- Count of NPSP batch jobs that failed with a TIME\_OUT error within the last 7 days
- Count (in minutes) of the NPSP batch job with the longest execution time within the last 7 days
- Are Custom TDTM Trigger Handlers in use

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)

Note Data about whether Customizable Rollups are enabled is collected when you enable or disable Customizable Rollups in NPSP Settings.

To give you a better picture of what the data looks like, here’s a sample telemetry record:

![A Feature Parameter record.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/feature-parameter-record.png)

For information about your privacy and how feature management works, read:

- [Salesforce.Org Privacy Policy](https://www.salesforce.org/legal-information/privacy-policy/)
- [Salesforce Feature Management](https://developer.salesforce.com/docs/atlas.en-us.packagingguide.meta/packagingguide/fma_manage_features.htm)