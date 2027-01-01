---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e559a11d04075b9f991d3c1ed5047e351a59cfc1113b2fe6b4893465f5c7d7d9
title: Appointment Bundle Aggregation Duration Downscale Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_bundle_aggregation_duration_downscale_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_bundle_aggregation_duration_downscale_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 608e70236fa2af02d85d9b3c203359d9bb1c3491977152c9053abb4765424967
description: Appointment Bundle Aggregation Duration Downscales have the following fields.
products:
  - Field Service
release: "264"
---
# Appointment Bundle Aggregation Duration Downscale Fields

Appointment Bundle Aggregation Duration Downscales have the following fields.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

 
| Field Name | Description |
| --- | --- |
| Bundle Aggregation Policy | The ID of the parent appointment bundle aggregation policy. |
| From Bundle Member Number | The number of the first bundle member to which the downscale is applied. |
| Max Reduction | The maximum reduction that can be applied to a bundle member. |
| Name | The name of the appointment bundle aggregation duration downscale policy. |
| Percentage of Reduction | The percentage of duration reduction. |
| To Bundle Member Number | The number of the last bundle member to which the downscale is applied. |

#### See Also

- [Create Appointment Bundle Aggregation Duration Downscales](https://help.salesforce.com/s/articleView?id=service.fs_set_up_bundling_aggregation_downscale_policy.htm&release=264.0.0&type=5 "Account for one-time tasks that are part of a bundle by downscaling the duration of the bundle member service appointments. You can create multiple aggregation duration downscales.")