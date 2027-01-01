---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 545b550b04dae8f2d0a1d3d5b297f8e694f9e28bb410871fc4117f9485b9f0b2
title: Learn About Multi-Step Scheduling
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_advanced_therapy_management_learn_about_multi_step_scheduling.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_advanced_therapy_management_learn_about_multi_step_scheduling.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 00290e5c8d495d729d4e616802cd72cb8a887665ff4510b06e8578c8b79be365
description: Advanced Therapy Management’s Multi-Step Scheduling feature enables users to book appointment slots for all the steps of a procedure at one time. Service territory relationships streamline the search by providing information about affiliated territories where consecutive work types are performed.
products:
  - Life Sciences
release: "264"
---
# Learn About Multi-Step Scheduling

Advanced Therapy Management’s Multi-Step Scheduling feature enables users to book appointment slots for all the steps of a procedure at one time. Service territory relationships streamline the search by providing information about affiliated territories where consecutive work types are performed.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
              or Life Sciences Cloud</p>
          </td>

        </tr>
      </tbody>
    </table>

Admins can also configure shifts of service resources assigned to a service territory for a work type (work procedure step). Multi-Step Scheduling collates all of this data on two new tabs: Schedule Appointments and Reschedule Appointments. When users conduct basic and advanced searches, they view available time slots for all work types configured as per the time required to complete each work type. Users can then book their preferred slots for all work types, and reschedule and cancel appointments as well.

You can use Multi-Step Scheduling both in the context of Life Sciences Cloud and with other products.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note When you enable Salesforce Scheduler settings, make sure to leave the Schedule Appointments Using Engagement Channels setting disabled. Advanced Therapy Management does not support multi-step scheduling with Engagement Channels.

- **[Assign Permission Sets and Permission Set Licenses To Your Advanced Therapy Management Users](https://help.salesforce.com/s/articleView?id=ind.admin_advanced_therapy_management_assign_permission_sets_and_licenses.htm&release=264.0.0&type=5)**  
    Help users manage slots with Advanced Therapy Management by assigning them the required permission sets and permission set licenses.
- **[Enable Salesforce Scheduler Settings](https://help.salesforce.com/s/articleView?id=ind.admin_advanced_therapy_management_enable_salesforce_scheduler_for_health_cloud_admin_settings.htm&release=264.0.0&type=5)**  
    Define the availabilities of service resources for work at a service territory by associating shifts with work types. To do this, you must first enable the Salesforce Scheduler for Health Cloud setting.
- **[Add the Appointment Slots Lightning Component to a Record Page](https://help.salesforce.com/s/articleView?id=ind.admin_advanced_therapy_management_add_the_appointment_slots_lightning_component.htm&release=264.0.0&type=5)**  
    Enable users to view and manage their scheduled and canceled appointments, and create new ones, by adding the Appointment Slots Lightning component to a record page. You can configure the Appointment Slots Lightning component on the record page of an Account, Case, Opportunity, or Care Program Enrollee object.
- **[Configure Scheduling Policies for Advanced Therapy Management](https://help.salesforce.com/s/articleView?id=ind.admin_advanced_therapy_management_configure_appointment_slot_intervals_with_scheduling_policies.htm&release=264.0.0&type=5)**  
    Make it easy for multi-step scheduling users to find and book appropriate slots. Configure time slot intervals to determine the intervals in which each appointment starts. Also enable Salesforce Scheduler to use service territory member’s shifts to search for slots.
- **[Considerations for Defining Availability of Slots](https://help.salesforce.com/s/articleView?id=ind.admin_advanced_therapy_management_considerations_for_defining_availability.htm&release=264.0.0&type=5)**  
    Get to know about the advantages and disadvantages of using time slots versus shifts to define the availability of appointment slots.
- **[Turn on Field-Level Security for Time Slots](https://help.salesforce.com/s/articleView?id=ind.admin_advanced_therapy_management_turn_on_field_level_security_for_the_time_slot_object.htm&release=264.0.0&type=5)**  
    Help users seamlessly search for slots by enabling the field-level security settings for the Maximum Appointment field in the Time Slot object. This setting is required for our internal APIs to fetch results for available slots.
- **[Set Up Data For Advanced Therapy Management in Your Org](https://help.salesforce.com/s/articleView?id=ind.admin_advanced_therapy_management_set_up_data_in_your_org.htm&release=264.0.0&type=5)**  
    Empower users to schedule appointments easily across multiple sites. To use Multi-Step Scheduling effectively, set up the required data for all objects in Advanced Therapy Management’s data model.
- **[What Is Partial Rescheduling in Advanced Therapy?](https://help.salesforce.com/s/articleView?id=ind.admin_advanced_therapy_management_what_is_partial_rescheduling.htm&release=264.0.0&type=5)**  
    Unlike a complete reschedule, partial reschedule cancels slots downstream from the work types you start with, and creates appointments in the existing service appointment group.
- **[Visibility for Buttons in Appointment Slot Component](https://help.salesforce.com/s/articleView?id=ind.admin_advanced_therapy_management_visibility_for_buttons_in_appointment_slot_component.htm&release=264.0.0&type=5)**  
    In Advanced Therapy Management, the status of the related service appointment group and the individual service appointments in the group determines the visibility of the Book New Slots, Reschedule Slots, and Cancel Slots buttons. You can provide conditional visibility of the Reschedule and Cancel buttons by cloning the Determine Cancel and Reschedule Button Visibility flow.
- **[Add a Quick Action Button to Confirm Booking Slots in Advanced Therapy Management](https://help.salesforce.com/s/articleView?id=ind.admin_advanced_therapy_management_add_quick_action_button_to_confirm_booking_slots.htm&release=264.0.0&type=5)**  
    To confirm booking requests, configure a quick action button on the highlights panel of a record page. You can configure the quick action button on the record pages of the Account, Case, Opportunity, and Care Program Enrollee objects.
- **[How Are Slot Results Optimized in Advanced Therapy Management?](https://help.salesforce.com/s/articleView?id=ind.admin_advanced_therapy_management_how_are_slot_results_optimized.htm&release=264.0.0&type=5)**  
    To offer the most optimized search results for available appointment slots, Advanced Therapy Management’s Multi-Step Scheduling filters slot results through a combination of internal and external checks.
- **[Keep Track of the Total Number of Patients Enrolled in Advanced Therapies](https://help.salesforce.com/s/articleView?id=ind.admin_advanced_therapy_management_keep_track_of_patients_enrolled_in_advanced_therapies.htm&release=264.0.0&type=5)**  
    You can easily track the total number of enrollees in advanced therapies. This helps plan for enrollee count upgrades to accommodate increasing enrollees in advanced therapies. Usage-based entitlement details provide more information about the enrollee count that you can use for billing purposes.