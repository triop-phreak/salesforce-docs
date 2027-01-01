---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2a7ab05ed62ddbe14b22552a83f9a2aedbae7bc3344eed98dfdb957302064839
title: Resource Priority Service Objective
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/pfs_optimization_theory_service_objectives_resource_priority.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_service_objectives_resource_priority.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1603d7d4f0ef712cdb65d1e2d0ced9b586b1ce98915630265a5cf035b464578d
description: Use the Field Service Resource Priority objective to assign a priority value to rank service resources. This priority value indicates which service resources to prioritize for scheduling over others. Prioritizing resources can be used in scenarios such as preferring to schedule appointments to internal resources over contractor resources.
products:
  - Field Service
release: "264"
---
# Resource Priority Service Objective

Use the Field Service Resource Priority objective to assign a priority value to rank service resources. This priority value indicates which service resources to prioritize for scheduling over others. Prioritizing resources can be used in scenarios such as preferring to schedule appointments to internal resources over contractor resources.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

![Package icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_package.png) _This is a Field Service managed package feature._

Use the Priority field or create a custom field on the Service Resource object of numeric type to store the priority of the service resource. Then, configure the Resource Priority Field picklist in the Resource Priority objective. A lower numerical value for a service resource priority represents a higher business priority, so the scheduling engine prefers scheduling that resource over a resource with a higher numerical value.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note

- While you can use any scale of priority values we recommend you use a scale of 1 to 10, without fractions.
- Resources with a priority value of null are considered as the lowest priority grade and least preferred.
- Resources with a priority value of 0 are considered the best candidates.
- Negative values are considered as null.

## When You’re Using Enhanced Scheduling and Optimization

The scheduling request finds the maximum priority values for all service resources in the request and uses that as the maximum value for the scale. All the priority values in the request are graded along this scale. The graded value of the service resource’s priority represents the penalty applied when that service resource is scheduled. The grade is multiplied by the weight of the Resource Priority objective in the scheduling policy to determine the resulting score of the schedule for an appointment.

When you use Get Candidates, the assessed penalty is normalized on a 0 to 100 scale to display the objective score explanation.

## When You’re Not Using Enhanced Scheduling and Optimization

The scheduling request finds the maximum priority values for all service resources in the request and uses that as the maximum value for the scale. All priority values in the request are graded along this scale. The inverse graded value of the service resource’s priority represents the bonus applied to the scheduling score when that service resource is scheduled. The grade is multiplied by the weight of the Resource Priority objective in the scheduling policy to determine the resulting score of the schedule for an appointment.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note

You can add [Relevance Groups](https://help.salesforce.com/s/articleView?id=service.pfs_relevance_groups.htm&type=5&language=en_US) to this service objective to prioritize scheduling to higher-ranked resources for only certain types of work. For example, relevance groups can be used to apply a Resource Priority service objective, which gives a higher rank to contractor resources over internal resources, for maintenance jobs only, while another Resource Priority objective can be created to prioritize scheduling customer-committed work to internal resources over contractor resources.

#### See Also

- [Manage Scheduling Policies](https://help.salesforce.com/s/articleView?id=service.pfs_scheduling.htm&type=5&language=en_US)
- [Fine-Tune the Scheduling Policy](https://help.salesforce.com/s/articleView?id=service.pfs_scheduling_policy_tuning.htm&type=5&language=en_US)