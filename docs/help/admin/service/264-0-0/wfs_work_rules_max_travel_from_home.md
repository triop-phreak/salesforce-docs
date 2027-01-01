---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bea791ccddf25debd5c0403641fd4e378da8c912a713f20e80f850b7b2377ac4
title: "Workforce Scheduling Rule Type: Maximum Travel from Home"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_work_rules_max_travel_from_home.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_work_rules_max_travel_from_home.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 163458b1879846d6c2e235096d764cea2132e2fcfcda0c735819d125b01cbc2b
description: Maximum Travel From Home is a Workforce Scheduling work rule type for setting the maximum distance or travel time between a resource’s home base and any appointment assigned to the resource. It’s a useful way to minimize mobile workers’ travel time. Maximum Travel from Home work rules are applicable to field scheduling.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# Workforce Scheduling Rule Type: Maximum Travel from Home

Maximum Travel From Home is a Workforce Scheduling work rule type for setting the maximum distance or travel time between a resource’s home base and any appointment assigned to the resource. It’s a useful way to minimize mobile workers’ travel time. Maximum Travel from Home work rules are applicable to field scheduling.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

Work rules of this type are particularly useful if your service territories are functional rather than geographical.

Work rules of this type contain the following settings.

 
| Field | Description |
| --- | --- |
| Maximum Travel From Home Type | Indicates whether the work rule enforces a maximum travel time or maximum distance. |
| Maximum Travel From Home | The maximum, which is measured in minutes for travel time and miles or kilometers for distance. The miles or kilometers preference is set in the Field Service Admin app. |

If a service resource’s home base (address) isn’t specified, the resource isn’t a candidate for any service appointment. If a service appointment lacks geocoordinates (calculated from an address), it can be assigned to any service resource with a home base.

Create work rules from Setup. Find and go to **Workforce Scheduling**, and under **Scheduling and Optimization** | **Appointment Scheduling Logic**, select **Work Rules**. To view or add work rule fields open the Object Manager in Setup and select the **Work Rule** custom object. To add work rules to a scheduling policy, see [Create and Manage Scheduling Policies in Workforce Scheduling](https://help.salesforce.com/s/articleView?id=service.wfs_policies_manage.htm&release=264.0.0&type=5 "Scheduling policies combine work rules and service objectives to control which resources and time slots Workforce Scheduling assigns to each appointment. Work rules decide who’s eligible, and service objectives decide who’s the best fit. During scheduling and optimization, the engine applies these criteria against factors like resource skills, travel time, and urgency to make sure the right person is assigned to the right job efficiently.").

#### See Also

- [Create and Manage Work Rules in Workforce Scheduling](https://help.salesforce.com/s/articleView?id=service.wfs_work_rules_manage.htm&release=264.0.0&type=5 "Work rules filter candidates for a service appointment by rejecting service resources that violate any rule. Every scheduling policy uses work rules to filter candidates before service objectives grade them.")