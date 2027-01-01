---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ef2176de7d3a37735bc486aacf42a26eff6cf05bfa8400c309b0a5ab690f9dc9
title: Set Up Salesforce Scheduler
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/appointment_scheduling_system_salesforce_scheduler.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.appointment_scheduling_system_salesforce_scheduler.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2381026ceae2a8095effc1d03adf6b8cbe50b67ac133133db48da1e903f90d92
description: You can book and manage patient appointments by using Salesforce Scheduler with Intelligent Appointment Management. Set up the data required to schedule providers and assets, such as service territories and resources, shifts and operating hours, and engagement channels.
products:
  - Health
release: "264"
---
# Set Up Salesforce Scheduler

You can book and manage patient appointments by using Salesforce Scheduler with Intelligent Appointment Management. Set up the data required to schedule providers and assets, such as service territories and resources, shifts and operating hours, and engagement channels.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
            </td>

          </tr>
        </tbody>
      </table>

1. **[Salesforce Scheduler for Health Cloud Limits](https://help.salesforce.com/s/articleView?id=ind.hc_admin_scheduler_limits.htm&release=264.0.0&type=5)**  
    Keep in mind the number of appointments supported per Health Cloud user. You can purchase more appointments to meet your business needs. Work with your account executive to find a solution that meets your goals.
2. **[Enable Salesforce Scheduler for Health Cloud](https://help.salesforce.com/s/articleView?id=ind.turn_on_salesforce_scheduler_for_health_cloud.htm&release=264.0.0&type=5)**  
    Enable Salesforce Scheduler so you can use it to book and manage patient appointments with Intelligent Appointment Management.
3. **[Configure Intelligent Appointment Management Settings for Salesforce Scheduler](https://help.salesforce.com/s/articleView?id=ind.configure_appointment_management_settings.htm&release=264.0.0&type=5)**  
    Configure settings that specify a named credential.
4. **[Make Providers Available for Appointment Scheduling](https://help.salesforce.com/s/articleView?id=ind.admin_appointment_management_providers.htm&release=264.0.0&type=5)**  
    To make a provider available for appointment scheduling, edit the Salesforce Scheduler permission set and then assign the permission set to all relevant providers.
5. **[Create Service Resources for Providers and Assets](https://help.salesforce.com/s/articleView?id=ind.create_a_service_resource.htm&release=264.0.0&type=5)**  
    For provider scheduling, create service resource records to represent providers. For asset scheduling, create service resources to represent assets. You can then associate these resources with territories and visit types.
6. **[Create and Enable Shifts for Channel Support in Intelligent Appointment Management](https://help.salesforce.com/s/articleView?id=ind.hc_iam_enable_shifts_for_channel_support_in_intelligent_appointment_management.htm&release=264.0.0&type=5)**  
    Create shifts to specify the availability of providers and assets for appointments. Then, set up engagement channel types to give patients and providers the flexibility to meet over the phone, with video, or in person. Don't use appointment modes with shifts.
7. **[Set Up Concurrent Scheduling for Intelligent Appointment Management](https://help.salesforce.com/s/articleView?id=ind.hc_admin_appointment_management_concurrent.htm&release=264.0.0&type=5)**  
    With concurrent scheduling, schedulers can book multiple customer appointments in the same time slot. Concurrent scheduling is available with Salesforce Scheduler as the concurrency limits are set for shifts and work types. However, if you're using an external scheduler that supports concurrency, Intelligent Appointment Management reflects this as it fetches all available slots.
8. **[Set Up Capacity-Based Scheduling for Intelligent Appointment Management](https://help.salesforce.com/s/articleView?id=ind.hc_admin_appointment_management_capacity.htm&release=264.0.0&type=5)**  
    Limit the number of appointments a scheduler can book for a given shift and type of work. For example, set a cap on the number of new patients a scheduler can book with a provider or at a clinic per day.
9. **[Set Up Recurring Scheduling for Intelligent Appointment Management](https://help.salesforce.com/s/articleView?id=ind.hc_admin_appointment_management_recurring.htm&release=264.0.0&type=5)**  
    Simplify the process of scheduling ongoing care such as physical therapy appointments that occur at regular intervals at a specified frequency. Add recurring scheduling to the Intelligent Appointment Management home page or the appointment guidance flow.
10. **[Configure Operating Hours for Providers and Facilities](https://help.salesforce.com/s/articleView?id=ind.configure_operating_hours_for_a_provider.htm&release=264.0.0&type=5)**  
    Configure operating hours for providers and facilities to use when scheduling appointments in Intelligent Appointment Management. If you track work hours by using shifts in Salesforce Scheduler, you can leave operating hours in service territory members and work types blank.
11. **[Create Service Territories for Facilities and Assets](https://help.salesforce.com/s/articleView?id=ind.create_a_service_territory.htm&release=264.0.0&type=5)**  
    Create a service territory to represent a facility where work is performed. For example, you can represent a hospital as a service territory. Later, you can assign providers who practice at that hospital as service territory members.
12. **[Create a Service Territory Member](https://help.salesforce.com/s/articleView?id=ind.associate_providers_with_their_facilities.htm&release=264.0.0&type=5)**  
    Providers are represented as service resources and facilities are represented as service territories. To associate a provider with a facility for scheduling, create a service territory member record.
13. **[Assign Visit Types to Service Territories](https://help.salesforce.com/s/articleView?id=ind.assign_appointment_templates_to_service_territories.htm&release=264.0.0&type=5)**  
    Map each visit type (work type) to a service territory.