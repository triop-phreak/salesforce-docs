---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5c2291ac2cbba6d45a3aaae1e6db92d0c2f96f639c10086d9b9bf3384cf0df81
title: Estimate a Service Resource’s Efficiency
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/pfs_efficiency.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.pfs_efficiency.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 039e29996bb32a4d6e093c5459d19c453bcc30fe189bce1e73864f36c3f5e5ed
description: People work at different paces depending on their skills and level of experience. Assign an efficiency score to service resources to facilitate scheduling. The scores are considered during scheduling and can affect an appointment’s scheduled end time.
products:
  - Field Service
release: "264"
---
# Estimate a Service Resource’s Efficiency

People work at different paces depending on their skills and level of experience. Assign an efficiency score to service resources to facilitate scheduling. The scores are considered during scheduling and can affect an appointment’s scheduled end time.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

![Package icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_package.png) _This is a Field Service managed package feature._

In the Efficiency field on a service resource record, enter a value from 0.1 through 10. An efficiency of 1 means that the mobile worker works at a typical or average speed. An efficiency greater than 1 means that the mobile worker works faster than average. Less than 1 means that the mobile worker works slower than average.

During schedule optimization, the following formula is used to estimate the time that a mobile worker needs to complete an appointment: _Duration / Efficiency = Actual time to perform an appointment_

If you’re using Enhanced Scheduling and Optimization, when service resource efficiencies are used and applied to the duration of the service appointment assignment, the engine rounds up the Actual time to perform an appointment values to the nearest minute. If you’re not using Enhanced Scheduling and Optimization, the engine rounds down to the nearest minute.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note

- Resource efficiency isn't supported for capacity-based service resources when you're using Enhanced Scheduling and Optimization.
- To give preference to highly efficient service resources in schedule optimization, create a Resource Priority service objective based on the service resource Efficiency field.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_example.png)

Example The estimated duration on the Battery Replacement work type is 60 minutes.

- Alexander, an expert, has an efficiency of 2.0. If Alexander is assigned to a Battery Replacement appointment, the appointment is scheduled to end 30 minutes after the scheduled start (60/2=30).
- Jane, a mobile worker, has an efficiency of 1.0. If Jane is assigned to a Battery Replacement appointment, the appointment is scheduled to end 1 hour after the scheduled start (60/1=60).
- Janice, a junior worker, has an efficiency of 0.5. If Janice is assigned to a Battery Replacement appointment, the appointment is scheduled to end 2 hours after the scheduled start (60/0.5=120).