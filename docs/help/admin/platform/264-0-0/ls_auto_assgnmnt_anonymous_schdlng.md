---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3eaaae6cb0006510da34539caa929aeb0874e54b3247d1a71f1181b2052927aa
title: Enable Automatic Resource Assignment and Anonymous Scheduling
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_auto_assgnmnt_anonymous_schdlng.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_auto_assgnmnt_anonymous_schdlng.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b19e380f0ab28f4d5d47deed8558f99fbc71f2a783c29d3b79b99ed33bc9f4b5
description: You can enable automatic service resource assignment to let users schedule appointments without selecting service resources. Customers or guest users don’t always know the names of service resources. And sometimes they don’t care about which resource they’re assigned. After you enable automatic resource assignment, service resources are automatically assigned based on the time slots users select. Also, you can hide the assigned resources’ names on the appointment summary page to protect their privacy.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Enable Automatic Resource Assignment and Anonymous Scheduling

You can enable automatic service resource assignment to let users schedule appointments without selecting service resources. Customers or guest users don’t always know the names of service resources. And sometimes they don’t care about which resource they’re assigned. After you enable automatic resource assignment, service resources are automatically assigned based on the time slots users select. Also, you can hide the assigned resources’ names on the appointment summary page to protect their privacy.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

In anonymous scheduling, Salesforce Scheduler shows the list of aggregated time slots for the service resources who are available for the selected work type group, engagement channel (optional), and service territory. After you select a time slot, Salesforce Scheduler randomly assigns a service resource from the resources available for the time slot. If you want to optimize resource utilization, enable the Appointment Distribution setting.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)

Note The random selection of a service resource applies only to the Lightning console. For APIs, Salesforce Scheduler returns a set of service resources available for each time slot.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_example.png)

Example Bruce, a customer, wants to meet a retail banker for wealth management queries at the 1 Market St. branch between 2 PM and 5 PM. Three retail bankers—John, Sara, and Jane—are available during this time. John is available for the 1 PM to 2 PM and 2 PM to 3 PM slots. Sara is available for the 2 PM to 3 PM, 3 PM to 4 PM, and 4 PM to 5 PM slots. And Jane is available for the 3 PM to 4 PM and 4 PM to 5 PM slots. In the time slot screen, Bruce sees a consolidated view of the available time slots: 1 PM to 2 PM, 2 PM to 3 PM, 3 PM to 4 PM, and 4 PM to 5 PM. If Bruce selects the 3 PM to 4 PM time slot, Salesforce Scheduler randomly assigns one of the three available retail bankers to the appointment.

- **[Grant Users Edit Access to the Anonymous Booking Field](https://help.salesforce.com/s/articleView?id=platform.ls_field_level_security_anonymous_booking.htm&release=264.0.0&type=5)**  
    Before you enable automatic service resource assignment, give users edit access to the Anonymous Booking field on the Service Appointment object.
- **[Enable Automatic Service Resource Assignment](https://help.salesforce.com/s/articleView?id=platform.ls_enable_auto_resource_assignment.htm&release=264.0.0&type=5)**  
    When automatic service resource assignment is enabled, your customers or guest users can schedule appointments without selecting a service resource. Based on the selected time slot, an appropriate service resource is automatically assigned to the appointment. You can also configure your flows to give users the option to manually select a service resource or have one assigned automatically.
- **[Enable Anonymous Resource Scheduling](https://help.salesforce.com/s/articleView?id=platform.ls_enable_anonymous_scheduling.htm&release=264.0.0&type=5)**  
    When anonymous scheduling is enabled, users don’t get to choose service resources during the scheduling process. Also, assigned resources’ names aren’t shown on the appointment summary page. Hiding service resource names from users protects their privacy. It also gives you the flexibility to assign different resources to appointments if the resources initially assigned become unavailable.