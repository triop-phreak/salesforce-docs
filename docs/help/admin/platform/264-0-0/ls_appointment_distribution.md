---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: afe0cb735bcaa34a653a01874889d180c4a6c710d58b648091e4cd6467d59fcb
title: Appointment Distribution
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_appointment_distribution.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_appointment_distribution.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4faeedb8313fa9a487c9b362d6c55e8b85a76215b54b7d00ef0972daeb520744
description: Appointment distribution lets you allocate appointments quickly and evenly among service resources. An equitable distribution of appointments ensures efficient use of service resources and increased productivity. Salesforce Scheduler uses service resources’ utilization scores to identify and suggest the least occupied eligible service resources for appointments. For an anonymous appointment, the least occupied eligible resource is automatically assigned to the appointment.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Appointment Distribution

Appointment distribution lets you allocate appointments quickly and evenly among service resources. An equitable distribution of appointments ensures efficient use of service resources and increased productivity. Salesforce Scheduler uses service resources’ utilization scores to identify and suggest the least occupied eligible service resources for appointments. For an anonymous appointment, the least occupied eligible resource is automatically assigned to the appointment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

To enhance the scheduling experience for users when appointment distribution is enabled, you can:

- Optimize the performance by defining the maximum number of eligible service resources you want to show for scheduling. Scheduling is a performance-intensive process. As the number of eligible resources increases, Salesforce Scheduler takes longer to fetch the resource list.
    
    Use the new Number of Resources to Show (Appointment Distribution) attribute in flows. This attribute is available in the Select Service Resource, Service Resource Availability, Select Service Appointment Time, and Select Service Resource and Service Appointment Time screen components. If you’re using APIs, use the resourceLimitApptDistribution parameter. This parameter is available in the getAppointmentCandidates REST API and the available-territory-slots Connect API.
- List the service resources based on their workload, with the least occupied resource at the top.
    
    Set the new Show service resources by Availability attribute to False. This attribute is available in the Select Service Resource, Service Resource Availability, and Select Service Resource and Service Appointment Time screen components. By default, it’s set to True and it sorts the resources by the earliest next availability date and time.

![appt\_dist\_attributes](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/scheduler/images/ls_appt_dist_attributes.png)

- **[Enable Appointment Distribution](https://help.salesforce.com/s/articleView?id=platform.ls_enable_appointment_distribution.htm&release=264.0.0&type=5)**  
    Enable the Appointment Distribution and Aggregate Resource Use settings. Then define an appointment assignment policy to calculate resource utilization and link the assignment policy to your scheduling policy.
- **[How Appointment Distribution Works](https://help.salesforce.com/s/articleView?id=platform.ls_how_appt_distribution_works.htm&release=264.0.0&type=5)**  
    These topics explain how appointment scheduling works when appointment distribution is enabled.