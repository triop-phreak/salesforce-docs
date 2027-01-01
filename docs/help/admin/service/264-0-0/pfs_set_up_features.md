---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c228bda0e858dab09d9436708b572c3b43906c4c3daab7b499fdcb1bb2273d28
title: Set Up Field Service Scheduling and Optimization Features
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/pfs_set_up_features.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.pfs_set_up_features.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b9d82fd179f53c3d52ff19a5fbec3141311260e16bf3b24bc9a3fc852380c279
description: Explore all that Scheduling and Optimization has to offer in Field Service. Add travel modes, set optimization priorities and work capacity, reserve time slots for designated work, and more.
products:
  - Field Service
release: "264"
---
# Set Up Field Service Scheduling and Optimization Features

Explore all that Scheduling and Optimization has to offer in Field Service. Add travel modes, set optimization priorities and work capacity, reserve time slots for designated work, and more.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

Before you get started, find a full list of features in [What’s Available in Enhanced Scheduling and Optimization](https://help.salesforce.com/s/articleView?id=service.pfs_enhanced_available.htm&release=264.0.0&type=5 "Review some highlights of the Field Service Enhanced Scheduling and Optimization engine.").

- **[Field Service Scheduling and Optimization Services](https://help.salesforce.com/s/articleView?id=service.pfs_scheduling_services.htm&release=264.0.0&type=5)**  
    Scheduling and optimization includes services used to schedule, reschedule, and unschedule service appointments.
- **[Set Up Sliding and Reshuffling for Scheduling and Appointment Booking](https://help.salesforce.com/s/articleView?id=service.pfs_sliding_service_appointment.htm&release=264.0.0&type=5)**  
    Free up time for scheduling more appointments when using Field Service appointment booking and scheduling. With sliding, service appointments on the Gantt can move to an earlier or later time, within the resource’s availability for the same shift. By using reshuffling and sliding together, service appointments on the Gantt can also move to a different day or to a different resource. Reshuffling and sliding service appointments provide more time slot availability and faster SLA compliance and enable the scheduling of longer service appointments by reducing white spaces.
- **[Set Up Travel Modes](https://help.salesforce.com/s/articleView?id=service.pfs_travel_modes_set_up.htm&release=264.0.0&type=5)**  
    Optimization services with different travel modes enhance predictive travel by providing more accurate travel time predictions and improving the completion rate of service appointments. By leveraging different types of travel modes, admins define the travel mode per territory, per primary service territory member, or both, to reflect transportation type (car, light truck, heavy truck, bicycle, or walking), the use of toll roads, and hazmat considerations.
- **[Configure Travel Time Buffers](https://help.salesforce.com/s/articleView?id=service.pfs_buffer_configure.htm&release=264.0.0&type=5)**  
    Add a buffer to travel time to account for additional travel-related activities such as parking, security checks, on-site navigation to better schedule your workforce. Configure travel time buffers at the org, service territory, or individual service appointment level to improve the precision of your scheduling operations.
- **[Prioritize Field Service Appointments for Optimization](https://help.salesforce.com/s/articleView?id=service.pfs_scheduling_priority_optimization.htm&release=264.0.0&type=5)**  
    When your team’s availability is limited, prioritize critical service appointments over less pressing work. You can assign dynamic priorities, such as values that increase as due dates approach. Optimization can consider priority values when it schedules appointments to time slots.
- **[Create Relevance Groups](https://help.salesforce.com/s/articleView?id=service.pfs_relevance_groups.htm&release=264.0.0&type=5)**  
    Use relevance groups to apply work rules and service objectives to certain groups of appointments or service territory members. You can apply different logic based on types of work and service resources within one scheduling policy. For example, use relevance groups to enforce your company policy on breaks and travel time for full-time versus part-time employees. Relevance groups can also use data insights from across your Salesforce org to improve scheduling. For example, use relevance groups to prioritize technicians with specific skills for high-priority accounts, or assign resources based on asset criticality or customer sentiment.
- **[Manage Field Service Scheduling Overlaps](https://help.salesforce.com/s/articleView?id=service.pfs_fix_overlaps_parent.htm&release=264.0.0&type=5)**  
    To fix scheduling overlaps in Field Service, where one appointment overlaps with another appointment or an absence, use any of several available methods.
- **[Fix Overlaps with an Automated Scheduling Flow](https://help.salesforce.com/s/articleView?id=service.pfs_enhanced_fix_schedule_overlaps_flow.htm&release=264.0.0&type=5)**  
    Tackle Field Service scheduling challenges with an automated flow that addresses and fixes schedule overlaps that occur due to an appointment ending late. Use the flow template recommendations or adjust the template to suit your specific use case. Fix Schedule Overlaps flow is available only when you're using Enhanced Scheduling and Optimization.
- **[Create Scheduling Recipes for Common Events](https://help.salesforce.com/s/articleView?id=service.pfs_create_scheduling_recipe.htm&release=264.0.0&type=5)**  
    Tackle common Field Service scheduling challenges with simple optimization “recipes” that address what happens to your schedule after appointment cancellations, time changes, and overlaps. Cover all scenarios by creating multiple recipes for each category.
- **[Manage Optimization Conflicts](https://help.salesforce.com/s/articleView?id=service.pfs_manage_opt_conflicts.htm&release=264.0.0&type=5)**  
    Enhance operational stability and reduce your optimization partial completion rate by preventing optimization conflicts when multiple optimization requests are made simultaneously on the same dataset. For example, prevent two users from creating optimization requests simultaneously for the same territory and horizon. Also configure what happens when schedule changes are made while optimization is running, for example, if a new job is automatically scheduled or a dispatcher reschedules a job while optimization is running.
- **[Reserve Time Slots for Designated Types of Work](https://help.salesforce.com/s/articleView?id=service.pfs_designated_work.htm&release=264.0.0&type=5)**  
    Create specific time slots in Field Service dedicated to service appointments that meet your criteria.
- **[Enable Multiday Field Service Appointments](https://help.salesforce.com/s/articleView?id=service.pfs_multiday.htm&release=264.0.0&type=5)**  
    Some Field Service industries have service appointments that span multiple days, for example, utility infrastructure repairs and installations. With multiday service appointments you can schedule service appointments that span resources' nonavailability without rule violations.
- **[Manage Work Capacity in Field Service](https://help.salesforce.com/s/articleView?id=service.fs_workcapacitylimits.htm&release=264.0.0&type=5)**  
    Control the work performed by your workforce according to dynamic company priorities.
- **[Set Up Optimization of Large Field Service Datasets with Dynamic Scaling](https://help.salesforce.com/s/articleView?id=service.pfs_enhanced_optimization_dynamic_scaling.htm&release=264.0.0&type=5)**  
    Manage large-scale global and in-day optimization effectively without splitting data due to system limits. Dynamic scaling intelligently structures data into logical clusters, seamlessly balancing demand and capacity while accounting for operational work rule constraints. This capability simplifies optimization management by enabling higher system limits, so you can optimize your entire dataset in one smooth operation. You don’t need to manually define optimization groups and boundaries. Dynamic scaling unifies and streamlines the optimization process, creating a single, cohesive solution that prevents conflicts and overlaps. Dynamic scaling is available only when you’re using Enhanced Scheduling and Optimization.