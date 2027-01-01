---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9af9dc26596ab1a791dd5bdb63262ae611f203359c9df41792c0713a128089bd
title: Configure Intelligent Appointment Management with AI Tools
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_configure_intelligent_appointment_management_with_ai_tools.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_configure_intelligent_appointment_management_with_ai_tools.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f986feeac63ec162f5e763b41d13578ef88a622409976f4fafd23c93fb3cacfb
description: Use an AI coding assistant to enable Intelligent Appointment Management, prepare a visit type and availability, and confirm that a bookable slot is returned. Add the appointment console, and optionally a self-scheduling site, waitlist, or concurrent scheduling.
products:
  - Health
release: "264"
---
# Configure Intelligent Appointment Management with AI Tools

Use an AI coding assistant to enable Intelligent Appointment Management, prepare a visit type and availability, and confirm that a bookable slot is returned. Add the appointment console, and optionally a self-scheduling site, waitlist, or concurrent scheduling.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d98315e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d98315e66 ">To change org configuration and sharing:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d98315e66 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d98315e66 ">To open appointment scheduling settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d98315e66 ">View Setup</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d98315e66 ">To run Health Cloud scheduling setup:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d98315e66 ">
              <p>Manage Health Cloud</p>
              <p style="margin-bottom:0;">A System Administrator profile or a custom
                permission set can supply this permission.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d98315e66 ">To create the scheduling records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d98315e66 ">Modify All Data</td>

          </tr>
        </tbody>
      </table>

For required products, licenses, and the values each stage sets, see [Requirements](https://help.salesforce.com/s/articleView?id=ind.hc_setup_intelligent_appointment_management_with_ai_tools.htm&release=264.0.0&type=5).

Before you begin:

- Complete Health Cloud Basic Setup, including Provider Search.
- Decide whether to enable Person Accounts. That change can't be undone.
- Confirm Customize Application, View Setup, Manage Health Cloud, and Modify All Data on the admin who runs setup.
- Confirm a Data Pipelines license. Data Pipelines is available for an extra cost. Assign the Data Pipelines Base User permission set before it is enabled.
- Install Salesforce CLI. This workflow uses it for metadata deploys.
- Connect a supported AI coding assistant to the Headless 360 MCP server. The server requires API version 67.0 or later.
- Collect a facility address that includes latitude and longitude, a provider, a visit type, and operating hours with a time zone.

Obtain the Multi-Step Scheduling permission set license only if you configure work procedures. Obtain Experience Cloud, an Aura site template, and a deployed My Domain only if you add patient self-scheduling. A named credential is required only for an external scheduling system.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_important.png)

Important Enabling Person Accounts and enabling Digital Experiences can't be undone. Approve those steps explicitly. An unqualified request to set up Intelligent Appointment Management runs every stage of the recipe.

Ask the assistant to start with a read-only preflight. For example, enter “Set up Intelligent Appointment Management on my Health Cloud org, starting with a read-only preflight.” You can skip a stage and return to it later. Ask the assistant to inspect the org before it resumes so it doesn't repeat completed configuration.

1. Run a read-only preflight
    
    Ask the assistant to inspect the org and report what is already enabled before it changes anything. Confirm Health Cloud, the four admin permissions, and whether Person Accounts and Digital Experiences are already on.
    
    When this step is complete, you have a list of missing prerequisites and the irreversible settings the later stages would turn on. No scheduling metadata has changed.
2. Enable Intelligent Appointment Management
    
    Approve enablement only after the preflight. The assistant turns on Intelligent Appointment Management and Data Pipelines. Assign the Data Pipelines Base User permission set first. Assign the Salesforce Scheduler permission set license to the provider user before the Lightning Scheduler permission set.
    
    Pin the metadata deploy to the org's API version. The minimum is 64. The scheduling record this stage creates for native booking is the Appointment Scheduling Policy. Create a named credential only when an external system books the appointment.
    
    When this step is complete, Intelligent Appointment Management is on and the provider user can be considered by the slot request.
3. Configure visit types, providers, and channels
    
    Ask the assistant to create the clinical records. Set the work type duration type to Minutes. Create the healthcare provider through the provider API with a type, a contact or an account but not both, provider details, NPIs, and specialties. The practitioner on a healthcare practitioner facility is a contact.
    
    Set appointment reason visibility to PATIENT\_SELF\_SCHEDULING. If the reason code you need isn't in the picklist, add it in Object Manager. The recipe doesn't add picklist values. The shipped value is None.
    
    Include work procedures only when you have the Multi-Step Scheduling permission set license. A work procedure step needs its parent procedure and a sequence number. Include asset types when a visit uses a room or equipment. This workflow doesn't create the asset record itself.
    
    For the values each record needs, see [Values the Recipe Sets](https://help.salesforce.com/s/articleView?id=ind.hc_setup_intelligent_appointment_management_with_ai_tools.htm&release=264.0.0&type=5).
    
    When this step is complete, the org has a visit type, a provider, and the channel and reason records you asked for.
4. Configure operating hours, territory, and shifts
    
    Create operating hours with a time zone and one time slot for each working weekday. Create an active service territory on those hours, an active service resource, and a territory member with an effective start date. The facility account needs a shipping address with latitude and longitude.
    
    Publish a shift in the future for that resource and territory. Add one shift work topic for each work type, with maximum appointments from 1 to 99. Relate the service territory to the work type.
    
    Run the data sync again after these records exist.
    
    When this step is complete, the provider has future published time that the slot request can use.
5. Verify a slot and book a test appointment
    
    Ask the assistant to request slots and book one. If the response succeeds and the slot list is empty, confirm that the Scheduler license was assigned before the Lightning Scheduler permission set, and that each working weekday has a time slot.
    
    Don't use an appointment update to reschedule. That request returns a 417 error. Cancel the appointment and book it again.
    
    When this step is complete, a test appointment exists for the visit type and provider you configured.
6. Deploy the appointment console
    
    Ask the assistant to deploy the console and then summarize what is configured and which manual steps remain. Typical manual steps are a missing license, My Domain for a self-scheduling site, a site name and URL path prefix, and appointment reason codes other than None.
    
    When this step is complete, a scheduler can book from the console, and you have the list of steps the assistant didn't automate.
7. Add a self-scheduling site only if patients book their own visits
    
    Provide a unique site name and URL path prefix. The site must use an Aura template. My Domain must already be deployed. Don't assign the self-service permission set to the admin. Assign it to the community users who schedule.
    
    This site path doesn't use an OmniScript. If you follow [Enable Patients to Schedule Their Own Appointments](https://help.salesforce.com/s/articleView?id=ind.admin_appointment_management_self_service.htm&release=264.0.0&type=5 "Many patients and plan members prefer the control and convenience of booking their appointments online rather than working through a call center. Set up an Experience Cloud site to enable patients or their caregivers to find time slots and book appointments with providers on their own, using a configurable Omnistudio flow."), that OmniScript flow requires OmniStudio. Say which path you want.
    
    When this step is complete, a community user can open the site and request a slot. Publish and activation finish asynchronously. Wait until the site is live before you test it.
8. Add waitlist, concurrent scheduling, or recurring appointments if you need them.
    
    Ask for these on an existing setup. For example, enter “Add waitlist and concurrent scheduling to my existing IAM setup.” Waitlist steps are flow-based. OmniStudio is used only for the recurring-appointments splash screen. A native appointment guidance flow doesn't need it.
    
    Concurrent scheduling uses the shift work topic maximum. Group overbooking stays out of this workflow until Group Scheduling is turned on.
    
    When this step is complete, the optional capability you named is on, and the assistant's summary lists anything you still do in Setup.

The core configuration gives call-center agents and care coordinators a visit type, a provider, and a service territory that return a bookable slot, with the appointment console available for booking.

Optional capabilities extend that setup to:

- A patient self-scheduling site on an Aura template, when My Domain is deployed and you supply the site name and URL path
- Waitlist and concurrent scheduling
- Recurring appointments, with OmniStudio only when you use the recurring splash screen
- An external scheduling system, when you create a named credential