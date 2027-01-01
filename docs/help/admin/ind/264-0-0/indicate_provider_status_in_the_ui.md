---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f44db2d30fdc7f7bd925fc2095ad70d35ea2dabff63e9eec690c8a302553d032
title: Show Assigned and Past Provider Badges
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/indicate_provider_status_in_the_ui.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.indicate_provider_status_in_the_ui.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bf1c8795501af6fee1939309d01564463a5867ef9fedba566a18b858cc494381
description: Often, a number of care providers and healthcare practitioners are involved in a patient’s care. To easily schedule appointments with the required practitioner, such as the primary care physician, you must display assigned and past provider badges on the provider’s card.
products:
  - Health
release: "264"
---
# Show Assigned and Past Provider Badges

Often, a number of care providers and healthcare practitioners are involved in a patient’s care. To easily schedule appointments with the required practitioner, such as the primary care physician, you must display assigned and past provider badges on the provider’s card.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d62244e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d62244e66 ">To provide access to features not covered under the Health Cloud Standard permission
              set:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d62244e66 ">Health Cloud Permission Set License</td>

          </tr>
        </tbody>
      </table>

If you’re bringing in patients from an external system, such as an EHR system, make sure you create an Intelligent Appointment Management URL Configuration. See [Connect to the External Scheduling System](https://help.salesforce.com/s/articleView?id=ind.connect_to_the_external_scheduling_system.htm&release=264.0.0&type=5 "Specify the REST endpoints that connect Health Cloud to the external scheduling system.").

1. Configure Intelligent Appointment Management to use standard objects.
    1. From Setup, in the Quick Find box, enter Health Cloud Settings, and then select **Health Cloud Settings**.
    2. Enable **Standard Objects for Account and Contact Relations**.
2. Map relationships between contacts, households, and business accounts by using objects in the group membership model.
    
    1. To represent household members and relationships between business accounts and households, use Contact Contact Relationship and Party Role Relationship records.
    2. Complete the prerequisites for Group Membership, and then enable Group Membership Settings. From Setup, in the Quick Find box, enter Group Membership, and then select **Group Membership Settings**. Turn on group membership.
    
    For details about the group membership model, see [Group Membership and Households](https://help.salesforce.com/s/articleView?id=ind.group_membership.htm&type=5&language=en_US).
3. From the App Launcher, select Healthcare Practitioner Facility, then go to a record associated with a Primary Care Physician.
    1. Make sure the checkbox for Primary Care Physician is selected. See [Connect Healthcare Practitioners with Facilities](https://help.salesforce.com/s/articleView?id=ind.create_healthcare_practitioner_facility_records.htm&release=264.0.0&type=5 "Define the relationship between a practitioner and a facility or organization by creating a healthcare practitioner facility record to represent the set of services that a practitioner provides at that facility or for that organization.").
    2. If you're using Salesforce Scheduler, make sure the provider is referenced in the Service Territory Member field.
4. If you haven’t already done so, add the Healthcare Appointment Scheduler component to the patient’s Person Account page layout and select the **Show provider badge** attribute. See [Add the Intelligent Appointment Management Component to Record Pages](https://help.salesforce.com/s/articleView?id=ind.hc_iam_configure_intelligent_appointment_management_component.htm&release=264.0.0&type=5 "Give schedulers the ability to schedule appointments from accounts, clinical service requests, or tasks. Select the features and fields to include in the appointment console.") .
5. Show assigned and past providers in the Appointments tab. The Past Provider badge automatically appears when the patient's medical data for the last year includes providers the patient has received care from.
    1. From the App Launcher, find and select **Accounts** to list the Person Accounts that represent patients.
    2. Open the record for a patient by clicking the name.
    3. In the Appointments tab, select a visit type.
    4. Select your preferences for the provider. Select the day and time when you want to schedule the appointment, the provider, their specialty, and the facility they’re associated with.
    5. Select **Search**.
        
        Assigned and past providers show assigned and past provider badges in the search results.
        
        ![Assigned provider badge appears under the provider's name in the Schedule Appointment tab on the patient's record page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/assigned_provider_badge.png)