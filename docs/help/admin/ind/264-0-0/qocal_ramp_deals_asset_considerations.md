---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 24bfe0c384cbe64a204b3b5417a2684cf4fb93d5386d405d8b7494762d23e3f2
title: Ramp Deal Structure for Groups
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_ramp_deals_asset_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_ramp_deals_asset_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0ed1059b88cd67796392c3ac6acc5c4b62f529e093a54303799b9d3933f8842f
description: Ramp deals contain time-bounded segments with distinct pricing, quantities, and discounts. The active structural mode dictates how you organize them.
products:
  - Revenue Cloud
release: "264"
---
# Ramp Deal Structure for Groups

Ramp deals contain time-bounded segments with distinct pricing, quantities, and discounts. The active structural mode dictates how you organize them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license, the Revenue Cloud Advanced license, or the Revenue Cloud Billing license</a>.</td></tr></tbody></table>

## Single-Level Structure (Default)

When only Ramp Deals for Groups in Quotes and Orders setting is turned on, the entire transaction is one implicit ramp schedule. Segments appear as a flat list of groups in the quote or order.

```
Quote or Order
└── Segment 1 (Group, Is Ramped = true)
└── Segment 2 (cloned from Segment 1)
└── Segment 3 (cloned from Segment 2)
```

This structure is the simpler of the two modes and works well when a deal has a single product set that ramps uniformly over time.

## Two-Level Nested Structure

When the Multiple Ramp Schedules Per Transaction setting is also turned on, the quote or order supports up to 10 independent ramp schedules. Each schedule is a top-level Ramp Schedule Group, and its segments are subgroups nested within it.

```
Quote or Order
├── Ramp Schedule Group A
│   ├── Segment 1 (Subgroup)
│   ├── Segment 2 (Subgroup)
│   └── Segment 3 (Subgroup)
└── Ramp Schedule Group B
    ├── Segment 1 (Subgroup)
    └── Segment 2 (Subgroup)
```

Use this structure when different product sets in the same deal ramp on different timelines—for example, a software subscription that scales annually alongside a professional services package that ramps quarterly.

## Key Objects

 
| Object | role |
| --- | --- |
| Ramp Schedule Group | Top-level container for a ramp schedule (two-level mode only). |
| Segment (Group or Subgroup) | A single time period with its own pricing, quantity, and discount. |
| Quote Line Item / Order Product | A product line assigned to one or more segments. |

## Structure to Use

 
| Scenario | Recommended Structure |
| --- | --- |
| Single product set, uniform ramp | Single-level |
| Multiple product sets with different ramp timelines | Two-level nested |
| Early renewal generating an auto-structured quote | Determined by the Multiple Ramp Schedules Per Transaction setting |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note All segments in a ramp schedule must share the same segment type. You can't combine Yearly and Custom segments in one schedule. The segment type you select for the first segment sets the type for the entire schedule.

To change it later, use Edit Ramp Schedule window to convert the whole schedule from Yearly to Custom, or from Custom to Yearly.