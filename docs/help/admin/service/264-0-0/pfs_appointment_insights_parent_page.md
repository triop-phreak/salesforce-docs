---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 299bef50977f1ccd11c1dcb7e86502cbf58a832f8ac4ef62a6feb23783bbada0
title: Get Scheduling Recommendations with Field Service Appointment Insights
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/pfs_appointment_insights_parent_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.pfs_appointment_insights_parent_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6fe56a20849093a0a9283ac77653c536a5119d8dcc7c022bd7cb7e092795f90c
description: Learn how Appointment Insights can help you improve the scheduling of service appointments. Appointment Insights helps you understand why a service appointment can’t be scheduled during optimization and which work rules are preventing its scheduling.
products:
  - Field Service
release: "264"
---
# Get Scheduling Recommendations with Field Service Appointment Insights

Learn how Appointment Insights can help you improve the scheduling of service appointments. Appointment Insights helps you understand why a service appointment can’t be scheduled during optimization and which work rules are preventing its scheduling.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

![Package icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_package.png) _This is a Field Service managed package feature._

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note Appointment Insights is available only when you’re using Enhanced Scheduling and Optimization.

Appointment Insights helps admins and dispatchers understand why a service appointment can't be scheduled during optimization and what changes they can make to the scheduling policy's work rules in order to qualify time slots and candidates for scheduling.

Appointment Insights checks for candidates within a 200-kilometer or 124-mile radius of the service appointment’s location or within a distance of 1.5 times the maximum travel distance defined in the scheduling policy, whichever is greater. It then applies relaxation strategies that check what changes you can make to a scheduling policy. Based on the output, it suggests what changes to make to qualify additional time slots and candidates for scheduling.

By revealing the work rules that limit the scheduling options and following the recommended actions, admins and dispatchers can adjust the automatic scheduling and qualify more time slots and candidates for a certain service appointment.

Appointment Insights appears on a service appointment record. It shows the work rules that prevent the scheduling of the service appointment and the recommended actions to relax those rules. It also shows potential time slots within the service appointment’s horizon dates that can become available for scheduling.

![Appointment Insights](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/pfs_appointment_insights.png)

- **[Set Up Appointment Insights](https://help.salesforce.com/s/articleView?id=service.pfs_appointment_insights_set_up.htm&release=264.0.0&type=5)**  
    Configure your Appointment Insights settings.
- **[Run Appointment Insights](https://help.salesforce.com/s/articleView?id=service.pfs_appointment_insights_view.htm&release=264.0.0&type=5)**  
    Run Appointment Insights to view the work rules that limit the scheduling options of a service appointment during optimization and to follow the recommended actions to relax those rules. You can also view potential time slots within the service appointment’s horizon dates that can become available for scheduling.
- **[Appointment Insights Work Rules](https://help.salesforce.com/s/articleView?id=service.pfs_appointment_insights_view_recommendations.htm&release=264.0.0&type=5)**  
    Review the work rules that Appointment Insights refers to.