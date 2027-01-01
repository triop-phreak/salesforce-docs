---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 37bf96c470be91654ab513be2d5204baecdb6b7fdc5880e669d81c990be68ee2
title: Set Up Workforce Scheduling
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_set_up_workforce_scheduling.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_set_up_workforce_scheduling.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e3235ea54995bd40d8d8ff606dd068de9b2a12dcbdabc265d9d5a34cdf123b8c
description: Turn on Workforce Scheduling, configure how it schedules work, and build the business data that scheduling depends on.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# Set Up Workforce Scheduling

Turn on Workforce Scheduling, configure how it schedules work, and build the business data that scheduling depends on.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

On-site scheduling and field scheduling are independent. Turning one on doesn't turn the other off, and an org supports turning both on.

Setup happens in two places. The Workforce Scheduling settings pages in Setup control how scheduling behaves. Salesforce Go walks you through creating the records that scheduling reads: users, work types, operating hours, service territories, and service resources. Work types can also be created from the Work Types list view.

- **[Configure Objects and Fields for Workforce Scheduling](https://help.salesforce.com/s/articleView?id=service.wfs_configure_objects_fields.htm&release=264.0.0&type=5)**  
    Define the service appointment statuses and resource absence types that Workforce Scheduling depends on.
- **[Enable On-Site Scheduling](https://help.salesforce.com/s/articleView?id=service.wfs_enable_on_site_scheduling.htm&release=264.0.0&type=5)**  
    Make on-site scheduling available across your org and set the options that shape appointments at your branches.
- **[Enable Field Scheduling](https://help.salesforce.com/s/articleView?id=service.wfs_enable_field_scheduling.htm&release=264.0.0&type=5)**  
    Make field scheduling available across your org and set the options that shape appointments requiring worker travel to constituent locations, such as homes, businesses, or inspection sites.
- **[Configure Additional Basic Settings](https://help.salesforce.com/s/articleView?id=service.wfs_configure_basic_settings.htm&release=264.0.0&type=5)**  
    Turn on optional Workforce Scheduling features, including approval-based absence blocking and geolocation data sharing with Google and Apple.
- **[Add Schedulable Object Picklist Values](https://help.salesforce.com/s/articleView?id=service.wfs_add_schedulable_object_values.htm&release=264.0.0&type=5)**  
    Add the objects that Workforce Scheduling creates for on-site and field appointments to the schedulable object picklists on the Work Type object.
- **[Configure Your Business Data](https://help.salesforce.com/s/articleView?id=service.wfs_configure_business_data.htm&release=264.0.0&type=5)**  
    Configure business data such as user access, work types, operating hours, and time slots.
- **[Use Status Categories to Share Appointments with Assigned Resources](https://help.salesforce.com/s/articleView?id=service.wfs_use_status_categories_share_appointments.htm&release=264.0.0&type=5)**  
    Use status categories to give service resources access to the appointments that they're assigned to — directly or using the Salesforce calendar.
- **[Set Up Territory Sharing](https://help.salesforce.com/s/articleView?id=service.wfs_set_up_territory_sharing.htm&release=264.0.0&type=5)**  
    Share scheduling records with every user who works in the same service territory through public groups that Workforce Scheduling manages for you.
- **[Configure Workforce Scheduling and Optimization](https://help.salesforce.com/s/articleView?id=service.wfs_config_scheduling.htm&release=264.0.0&type=5)**  
    Set the org-level defaults that control how Workforce Scheduling creates and schedules service appointments — and, for field work, how it optimizes the schedule.
- **[Create and Manage Scheduling Policies in Workforce Scheduling](https://help.salesforce.com/s/articleView?id=service.wfs_policies_manage.htm&release=264.0.0&type=5)**  
    Scheduling policies combine work rules and service objectives to control which resources and time slots Workforce Scheduling assigns to each appointment. Work rules decide who’s eligible, and service objectives decide who’s the best fit. During scheduling and optimization, the engine applies these criteria against factors like resource skills, travel time, and urgency to make sure the right person is assigned to the right job efficiently.
- **[Create and Manage Service Objectives in Workforce Scheduling](https://help.salesforce.com/s/articleView?id=service.wfs_service_objectives_manage.htm&release=264.0.0&type=5)**  
    Add service objectives to a scheduling policy to represent your business priorities. The scheduling engine grades candidate schedules against the objectives you assign and their relative weights.
- **[Create and Manage Work Rules in Workforce Scheduling](https://help.salesforce.com/s/articleView?id=service.wfs_work_rules_manage.htm&release=264.0.0&type=5)**  
    Work rules filter candidates for a service appointment by rejecting service resources that violate any rule. Every scheduling policy uses work rules to filter candidates before service objectives grade them.
- **[Configure Routing and Travel for Workforce Scheduling](https://help.salesforce.com/s/articleView?id=service.wfs_routing_travel_config.htm&release=264.0.0&type=5)**  
    Workforce Scheduling routing calculates travel times to determine the best route for mobile workers traveling to field appointments. This way, your team can work efficiently and maintain service levels. Accurate routing is essential for optimal scheduling because it provides more accurate travel time predictions so that mobile workers can complete more jobs in less time. This improved accuracy reduces travel costs and improves customer satisfaction by ensuring timely arrivals. Set your travel preferences and travel mode so that scheduling reflects your organization’s routing decisions. Routing and travel time calculations are relevant to field appointments only.
- **[Set Up Guest Scheduling Flows in Workforce Scheduling](https://help.salesforce.com/s/articleView?id=service.wfs_set_up_guest_scheduling.htm&release=264.0.0&type=5)**  
    Allow guest users to schedule from your Experience Cloud site so visitors can book, reschedule, and cancel appointments without signing in.
- **[Set Up Community Scheduling in Workforce Scheduling](https://help.salesforce.com/s/articleView?id=service.wfs_set_up_community_scheduling.htm&release=264.0.0&type=5)**  
    Add scheduling to your Experience Cloud site so signed-in community and partner users can book, reschedule, and cancel their own appointments.