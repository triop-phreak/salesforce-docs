---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 127e4f189d8c07c4f0fe14eebdd53c1cacfc190dabe16566720aec07dc0f7e85
title: "Work Rule Entry: Service Resource Availability"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/pfs_optimization_theory_work_rule_entry_service_resource_availability.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_work_rule_entry_service_resource_availability.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f09cd0d8a8f26704c30cab9790f06dfa77ed8520239b1648ee0d9227dc9ff49c
description: Use work rule entries to add multiple flexible breaks that start relative to the beginning of a service resource’s availability.
products:
  - Field Service
release: "264"
---
# Work Rule Entry: Service Resource Availability

Use work rule entries to add multiple flexible breaks that start relative to the beginning of a service resource’s availability.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

![Package icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_package.png) _This is a Field Service managed package feature._

Work rules entries have these fields.

 
| Field Name | Description |
| --- | --- |
| Break Duration | The length of the break in minutes. |
| Earliest Break Start (minutes) | The minimum number of minutes between the start of the day and the beginning of the break. For example, enter 120 for a break at least two hours after the day starts. |
| Latest Break End (minutes) | The maximum number of minutes between the start of the day and the end of the break. For example, enter 300 for a break that ends five hours after the day starts. |
| Work Rule | The name of the associated work rule. |
| Work Rule Entry Name | An auto-number name for the work rule entry. |

To view or add work rule entry fields, open the Object Manager in Setup and select the Work Rule custom object. Under Page Layouts, select **Related Lists** and drag Work Rule Entries to add it to your page layout.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note To create a Service Resource Availability work rule that creates breaks and calculates travel time, enable the **Calculate travel and breaks** setting in Field Service Settings.

## Flexible Breaks

Watch the video to see how to schedule multiple flexible breaks with enhanced work rules.

Flexible breaks are scheduled based on their duration and a time window relative to the beginning of the service resource's day. You can add up to three work rule entry breaks to work rules of the Service Resource Availability type. You can’t add a break schedule to the parent work rule and use work rule entries.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_example.png)

Example

Let’s say you want to schedule breaks for mobile workers, and their shifts last about 10 hours. You want to schedule a 20-minute break about two hours into the day, a 45-minute meal break in the middle of the day, and another 20-minute break about two hours before the end of the shift. Create three work rule entries, with these settings:

   
| Work Rule Entry | Break Duration | Earliest Break Start | Latest Break End |
| --- | --- | --- | --- |
| First break | 20 | 100 | 180 |
| Meal break | 45 | 240 | 360 |
| Second break | 20 | 460 | 580 |

If the worker’s availability starts at 8:00 AM, the first break is scheduled between 9:40 AM and 11:00 AM. The meal break happens between 12:00 PM and 2:00 PM, and the last break happens between 3:40 PM and 5:00 PM.