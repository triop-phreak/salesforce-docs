---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c96043907c05f0e3e330eecfc117772a06ec9e198fedd815a08f157026589ae5
title: Same Site Service Objective
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/pfs_optimization_theory_service_objectives_same_site.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_service_objectives_same_site.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a08123b6f1d15561a68002bd428ed4f71ab6e96b1bf75ebfc51ed524a96c90be
description: Use the Field Service Same Site objective to make sure a minimal number of mobile workers visit the same location by scheduling service appointments located at the same site together. For example, scheduling appointments for the same location with the same service resource can save time and effort and can eliminate the need for multiple trips.
products:
  - Field Service
release: "264"
---
# Same Site Service Objective

Use the Field Service Same Site objective to make sure a minimal number of mobile workers visit the same location by scheduling service appointments located at the same site together. For example, scheduling appointments for the same location with the same service resource can save time and effort and can eliminate the need for multiple trips.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

![Package icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_package.png) _This is a Field Service managed package feature._

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note

This objective is supported only when you’re using Enhanced Scheduling and Optimization. Relevance groups isn’t supported for this objective.

The Same Site objective prefers scheduling service appointments with the same location consecutively in the same shift to the same resource. Maximize productivity and reduce travel time by defining exactly how service appointments are grouped at a single location: either within a close vicinity of up to one second of travel time (default), or by identical latitude and longitude coordinates. For complex sites such as campuses or farms, where multiple appointments exist without traditional connecting roads, select **Use Exact Location**. For example, with exact location matching, you can make sure your mobile worker first completes all service appointments in building A within a campus, before moving on to building B nearby. In Setup, add the Use Exact Location field to your Same Site service objective page layout and confirm that this page layout is assigned to the Same Site record type.

To strictly enforce grouping service appointments, use [Appointment Bundling](https://help.salesforce.com/s/articleView?id=service.fs_set_up_bundling.htm&type=5&language=en_US). This functionality combines appointments into one entity so that they’re always scheduled with the same service resource in one trip. However, in some scenarios you can prefer not to schedule appointments at the same location together at the same time. For example, if one of the appointments has a preference for a specific service resource but the same service resource isn’t skilled for the other appointments. In this case, implementing a Same Site objective as a scheduling preference balanced with other objectives is a better option. The scheduling engine can schedule all jobs at the same location together while preventing any appointment that requires a separate service resource from being scheduled at the same time. The Appointment Bundler is a more rigid tool that groups appointments at the same location for scheduling together, whereas the Same Site objective is more flexible. Each solution has its benefits.

## When You’re Using Enhanced Scheduling and Optimization

The Same Site objective in a policy penalizes service appointments that aren’t scheduled together at the same location, if multiple appointments are at the same longitude and latitude, or within close proximity of up to one second travel. The penalty is determined by the ratio of the same-site appointments not scheduled together versus the total number of same-site appointments in the request that can be scheduled together. To calculate the resulting score for the schedule of an appointment, this ratio is then multiplied by the weight of the Same Site objective in the scheduling policy, and then multiplied again by 100 to amplify the bonus of scheduling same-site appointments together.

## When You’re Not Using Enhanced Scheduling and Optimization

This service objective isn’t supported.

#### See Also

- [Manage Scheduling Policies](https://help.salesforce.com/s/articleView?id=service.pfs_scheduling.htm&type=5&language=en_US)
- [Fine-Tune the Scheduling Policy](https://help.salesforce.com/s/articleView?id=service.pfs_scheduling_policy_tuning.htm&type=5&language=en_US)
- [Set Up Field Service Appointment Bundling](https://help.salesforce.com/s/articleView?id=service.fs_set_up_bundling.htm&type=5&language=en_US)