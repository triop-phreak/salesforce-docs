---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d2f1cf454a1c491d722b24e67ea03d25339486d136ab357e9698352b4375943d
title: Intelligent Appointment Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/set_up_intelligent_appointment_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.set_up_intelligent_appointment_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1e2f41289185ba0596a078fc027023f035a5cadab6009a4cc4c9736a31712c8c
description: Scheduling and managing appointments is at the center of key patient engagement processes such as patient intake, cost estimation of services, patient education, and post-visit surveys. With the Health Cloud Intelligent Appointment Management's easy-to-use console, call center agents and care coordinators can efficiently and accurately schedule appointments.
products:
  - Health
release: "264"
---
# Intelligent Appointment Management

Scheduling and managing appointments is at the center of key patient engagement processes such as patient intake, cost estimation of services, patient education, and post-visit surveys. With the Health Cloud Intelligent Appointment Management's easy-to-use console, call center agents and care coordinators can efficiently and accurately schedule appointments.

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
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d199215e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d199215e66 ">To use Health Cloud</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d199215e66 ">Health Cloud Foundation permission set</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note Before you set up Intelligent Appointment Management, you must enable Person Accounts.

The console also supports EHR integration by providing FHIR-aligned connectors with out-of-the-box Mulesoft Accelerators. You choose your own scheduling engine: either connect to an electronic health records (EHR) system, or run everything from Health Cloud with Salesforce Scheduler. And with Einstein Predictions, you can deploy AI to help reduce no-shows.

1. **[Compare the Salesforce Scheduler Flow with Intelligent Appointment Management](https://help.salesforce.com/s/articleView?id=ind.hc_admin_appointment_management_compare_with_scheduler_flow.htm&release=264.0.0&type=5)**  
    If you use only Salesforce Scheduler to book healthcare appointments, learn how Intelligent Appointment Management enhances the scheduling experience with more precise provider searches, flexible scheduling options, automated appointment guidance, and predictive analysis.
2. **[Get Started with Intelligent Appointment Management](https://help.salesforce.com/s/articleView?id=ind.hc_appointment_management_get_started.htm&release=264.0.0&type=5)**  
    Before you can use Intelligent Appointment Management, set up Provider Search and verify that the Care Provider Searchable Field records are populating correctly. Next, set up the users who schedule appointments for patients, such as call center agents and coordinators. Then, create the records you need to connect patients to the right provider. After these steps are complete, configure your back-end scheduling system to view appointment slots.
3. **[Set Up Your Back-End Scheduling System](https://help.salesforce.com/s/articleView?id=ind.appointment_scheduling_system.htm&release=264.0.0&type=5)**  
    Intelligent Appointment Management uses data such as provider availability when you book and manage patient appointments. You can store this data in Salesforce Scheduler or in an external scheduling system.
4. **[Configure the Intelligent Appointment Management Component](https://help.salesforce.com/s/articleView?id=ind.hc_admin_appointment_management_component.htm&release=264.0.0&type=5)**  
    Make it easy for call center operators and care coordinators to find the most suitable appointments for patients. Add the Intelligent Appointment Management component to a record page so that users can book, modify, and cancel appointments all in one place.
5. **[Set Up Multi-Step Scheduling for Intelligent Appointment Management](https://help.salesforce.com/s/articleView?id=ind.hc_admin_appointment_management_multi_step_setup.htm&release=264.0.0&type=5)**  
    Make it easier for schedulers to book a series of related appointments at once. Create templates that specify the types of appointments to book in a series, in the right order, and at the right time intervals. A prebuilt workflow walks schedulers through the steps to book each of the appointments and confirms the availability of appointment slots each step of the way. Schedulers can skip appointments in a series, cancel one or all of the appointments in a series, and act swiftly when notifications alert them to scheduling issues.
6. **[Set Up Asset Scheduling for Intelligent Appointment Management](https://help.salesforce.com/s/articleView?id=ind.hc_admin_appointment_management_asset.htm&release=264.0.0&type=5)**  
    Provide schedulers a way to efficiently book rooms, equipment, and other assets exclusively or along with providers. Create the required asset records, set up your back-end scheduling system for asset scheduling, and add asset scheduling to the Intelligent Appointment Management console.
7. **[Set Up Multi-Resource Scheduling for Intelligent Appointment Management](https://help.salesforce.com/s/articleView?id=ind.hc_admin_appointment_management_multi_resource.htm&release=264.0.0&type=5)**  
    Improve care coordination by ensuring that all relevant providers and assets are available for patient appointments. Add multi-resource scheduling to the Intelligent Appointment Management console and enable related features.
8. **[Customize the Intelligent Appointment Management Home Page](https://help.salesforce.com/s/articleView?id=ind.hc_admin_appointment_management_home_page.htm&release=264.0.0&type=5)**  
    A home page Omniscript included with Health Cloud gives schedulers and care coordinators access to appointment scheduling workflows and appointment guidance in one convenient location. Use the home page as is or customize the home page Omniscript and Flexcards to tailor the appointment scheduling experience to the unique needs of your organization.
9. **[Manage Time Zones During Patient Scheduling](https://help.salesforce.com/s/articleView?id=ind.hc_admin_appointment_management_time_zone_management.htm&release=264.0.0&type=5)**  
    The appointment scheduling pages include a Time Zone setting that shows the logged in user’s time zone by default. Schedulers can use this setting to select the patient's time zone instead of their own time zone. This makes it easier for schedulers to coordinate with patients and helps the patients to avoid missed appointments due to time zone confusion or errors. Schedulers can select the patient’s time zone during the initial booking and they can select a different time zone if the patient requests changes later.
10. **[Set Up Optional Intelligent Appointment Management Features](https://help.salesforce.com/s/articleView?id=ind.hc_admin_appointment_management_optional_features.htm&release=264.0.0&type=5)**  
    Help schedulers connect patients with the most suitable providers by showing which providers accept new patients, and which providers are assigned to a patient or were previously assigned to a patient. Create appointment guidance that walks schedulers through the steps to schedule an appointment. Use predictive analytics to find ideal appointment times. Automatically send emails when appointments are scheduled or canceled.
11. **[Enable Patients to Schedule Their Own Appointments](https://help.salesforce.com/s/articleView?id=ind.admin_appointment_management_self_service.htm&release=264.0.0&type=5)**  
    Many patients and plan members prefer the control and convenience of booking their appointments online rather than working through a call center. Set up an Experience Cloud site to enable patients or their caregivers to find time slots and book appointments with providers on their own, using a configurable Omnistudio flow.
12. **[Group Scheduling](https://help.salesforce.com/s/articleView?id=ind.hc_admin_appointment_management_group_scheduling.htm&release=264.0.0&type=5)**  
    Schedule a single appointment for multiple patients or attendees by using group scheduling. Support immunizations, medical appointments, and behavioral health sessions for groups through all channels to help care coordinators provide patients with exceptional care.
13. **[Waitlist Management](https://help.salesforce.com/s/articleView?id=ind.hc_admin_waitlist_management.htm&release=264.0.0&type=5)**  
    Reduce delays and improve access to care by sending automated appointment invitations to patients on a waitlist when appointment slots become available. Add patients to the waitlist quickly and easily, and prioritize the patients based on patient wait time. Patients can accept or decline appointment invitations from your organization’s patient self-scheduling portal.
14. **[Digital Wallet for Appointment Management](https://help.salesforce.com/s/articleView?id=ind.hc_admin_appointment_management_digital_wallet.htm&release=264.0.0&type=5)**  
    Gain real-time visibility into your intelligent appointment management API consumption by using Digital Wallet. By integrating with Data 360, it offers visibility into entitlement usage and operational limits to help you avoid overages. The Digital Wallet tracks billable usage for appointment management tasks such as booking, updating, and canceling appointments.
15. **[Troubleshoot Intelligent Appointment Management Setup Issues](https://help.salesforce.com/s/articleView?id=ind.hc_admin_appointment_management_troubleshooter.htm&release=264.0.0&type=5)**  
    Save time during implementation and resolve configuration issues that come up later by running Health Cloud Troubleshooter. This diagnostic tool helps you verify that required records are set up correctly and that users have the relevant permissions. It identifies and fixes invalid data, missing data, and missing permissions.
16. **[Extend Intelligent Appointment Management Workflows by Using APIs and Invocable Actions](https://help.salesforce.com/s/articleView?id=ind.hc_admin_appointment_management_apis_invocable_actions.htm&release=264.0.0&type=5)**  
    Use APIs and invocable actions to improve appointment management workflows helping users create, update, and cancel appointments. Customize end-to-end appointment management experiences for agents by using invocable actions to create Agentforce actions. Develop custom user experiences for patient self-scheduling workflows with public APIs.
17. **[Set Up Intelligent Appointment Management with AI Tools](https://help.salesforce.com/s/articleView?id=ind.hc_setup_intelligent_appointment_management_with_ai_tools.htm&release=264.0.0&type=5)**  
    Configure Intelligent Appointment Management in Health Cloud through a conversation with an AI coding assistant. The assistant runs a read-only preflight, enables scheduling, prepares visit types and availability, and verifies that a bookable slot comes back.
18. **[Manage Appointments with Intelligent Appointment Management](https://help.salesforce.com/s/articleView?id=ind.manage_appointments.htm&release=264.0.0&type=5)**  
    Schedule and manage appointments with Health Cloud’s Intelligent Appointment Management console. Depending on your org's configuration, you can schedule a single resource appointment with a single provider or asset, and a multi-resource appointment with two providers or a provider and an asset. You can also schedule recurring appointments for ongoing care and multi-step appointments for an appointment series.