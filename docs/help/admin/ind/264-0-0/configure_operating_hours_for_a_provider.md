---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c4f2563beab26d01b0d2ee64851038964bb615f8e91fba6b0e4f6bd95e79a487
title: Configure Operating Hours for Providers and Facilities
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/configure_operating_hours_for_a_provider.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.configure_operating_hours_for_a_provider.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dc65c49f5ff2c6eec85a0adfd554c49ab1963103b770022de4b35e2a775a14cf
description: Configure operating hours for providers and facilities to use when scheduling appointments in Intelligent Appointment Management. If you track work hours by using shifts in Salesforce Scheduler, you can leave operating hours in service territory members and work types blank.
products:
  - Health
release: "264"
---
# Configure Operating Hours for Providers and Facilities

Configure operating hours for providers and facilities to use when scheduling appointments in Intelligent Appointment Management. If you track work hours by using shifts in Salesforce Scheduler, you can leave operating hours in service territory members and work types blank.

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


            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d172352e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d172352e66 ">To use Salesforce Scheduler:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d172352e66 ">
              <p>Schedulable resource add-on</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Salesforce Platform Starter license</p>
            </td>

          </tr>
        </tbody>
      </table>

Set up providers as service resources. Set up facilities as service territories, and associate providers to a service territory by using service territory members. You can specify operating hours for the service territory and for service territory members. You must also specify operating hours in healthcare practitioner facility records.

There are a few ways to set up operating hours.

- From the Operating Hours tab.
    
    Create operating hours this way for service territories (facilities).
- From a service territory member record (which links a provider to a facility for scheduling), click **Add Time Slots** in the Operating Hours card.
    
    To access this record, open a service territory record and click the Related tab to view the Service Territory Members related list. Or from a service resource record, go to the Service Territories related list.
- From a work type record (which represents a type of visit), click **Add Time Slots** in the Operating Hours card.

Here’s how to set up operating hours from the Operating Hours tab.

1. From the App Launcher, find and select **Salesforce Scheduler Setup**.
    
    This app opens up multiple object tabs, including Service Territories, Service Resources, Operating Hours, and Work Types.
2. Go to the Operating Hours tab.
3. Click **New**.
4. Enter a name for the operating hours and select a time zone.
5. To add a time slot, under Set Service Appointment Windows, click **Add Row**.
6. Select a day, start time, and end time for the time slot. Optionally, select a work type.
    
    If the end time is on the next day, that time slot appears in the next day’s column while scheduling an appointment. For example, the start time is 8:00 PM on Tuesday and the end time is 12:00 AM on Wednesday. The time slot appears in the column for Wednesday and not in the column for Tuesday.
7. If Concurrent Scheduling is enabled in Salesforce Scheduler, you can also define time slots for concurrent appointments and specify the maximum number of appointments in a time slot. Under Set Concurrent Service Appointment Windows, click **Add Row**. For more information, see [Define Time Slots for Concurrent Scheduling](https://help.salesforce.com/s/articleView?id=platform.ls_set_max_appointments.htm&type=5&language=en_US).
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note Create concurrent time slots only for those operating hours that you plan to assign to service territory members. During appointment scheduling, only the concurrent time slots in the service territory member’s operating hours are available for selection. Any concurrent time slots in the work type’s or service territory’s operating hours aren’t available.
    
    For details about configuration requirements for concurrent scheduling using shifts, see [Set Up Concurrent Scheduling for Intelligent Appointment Management](https://help.salesforce.com/s/articleView?id=ind.hc_admin_appointment_management_concurrent.htm&release=264.0.0&type=5 "With concurrent scheduling, schedulers can book multiple customer appointments in the same time slot. Concurrent scheduling is available with Salesforce Scheduler as the concurrency limits are set for shifts and work types. However, if you're using an external scheduler that supports concurrency, Intelligent Appointment Management reflects this as it fetches all available slots.").
8. **Save** your changes.
9. If you haven’t already done so, add operating hours to healthcare practitioner facility records.
    
    To show time slots in the correct time zones, Intelligent Appointment Management requires that a healthcare practitioner facility and its related service territory specify the same operating hours. During appointment scheduling, Intelligent Appointment Management shows time slots in the time zone of the logged-in user.

Sync data for Provider Search to confirm that the operating hours data is shown in the Care Provider Searchable Field object.

#### See Also

- [Enable and Configure Concurrent Scheduling](https://help.salesforce.com/s/articleView?id=platform.ls_set_up_concurrent.htm&type=5&language=en_US)
- [Connect Healthcare Practitioners with Facilities](https://help.salesforce.com/s/articleView?id=ind.create_healthcare_practitioner_facility_records.htm&release=264.0.0&type=5 "Define the relationship between a practitioner and a facility or organization by creating a healthcare practitioner facility record to represent the set of services that a practitioner provides at that facility or for that organization.")
- [Synchronize Provider Search Data Manually](https://help.salesforce.com/s/articleView?id=ind.admin_provider_search_data_sync.htm&release=264.0.0&type=5 "The standard Data Processing Engine (DPE) definition automatically updates the Care Provider Searchable Field records used for Provider Search one time per day. If you’re testing your setup and don’t want to wait for the automatic data sync, use the on-demand manual data sync.")