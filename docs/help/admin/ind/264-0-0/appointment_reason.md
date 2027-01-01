---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a8187a64429ed080cfb48de64aa8c30ba5670e777d5ac8040da35ddfe2611597
title: Provide User-Friendly Appointment Reasons
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/appointment_reason.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.appointment_reason.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 42797ea4dcaf90f23cf873fb880f60cdebd281b9e21096e74bbbb76e42fd484e
description: Give patients a set of easy-to-understand options to pick from when they’re asked the reason for booking an appointment through an Experience Cloud site.
products:
  - Health
release: "264"
---
# Provide User-Friendly Appointment Reasons

Give patients a set of easy-to-understand options to pick from when they’re asked the reason for booking an appointment through an Experience Cloud site.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d150132e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d150132e66 ">To update picklists:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d150132e66 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d150132e66 ">To create or update appointment reason records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d150132e66 ">
              <p>Health Cloud Appointment Management permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Edit on Appointment
                Reason</p>
            </td>

          </tr>
        </tbody>
      </table>

Appointment reasons are mapped to work types. When a patient selects a reason for their visit, the underlying work type is used to fetch available time slots.

Each reason for a visit maps to one work type. One work type can map to multiple reasons for a visit.

For example, suppose a patient selects Annual Checkup as the reason for their visit. That reason maps to the work type called 30-minute office visit. That same 30-minute office visit work type can also map to additional reasons for the visit, such as follow-up appointment, diabetes checkup, or physical therapy.

1. In Object Manager, set up the Appointment Reason object.
    1. On the Fields & Relationships page, click **Appointment Reason**. Then add appointment reason picklist values.
    2. On the Page Layouts page, click **Appointment Reason Layout**. Verify that the page layout includes the Resource Type and Work Type for Established Patient fields.
2. If you use engagement channels, set up the Appointment Reason Engagement Channel Type object. On the Page Layouts page, click **Appointment Reason Engagement Channel Type Layout**. Verify that the page layout includes the Work Type for Established Patient field.
3. From the App Launcher, find and select **Appointment Reasons**, and then create an appointment reason record that maps to a work type.
    
    Keep in mind these details.
    
     
    | Fields | Details |
    | --- | --- |
    | Default Work Type, Work Type for Established Patient | Typically, work types for new patients have a longer appointment duration. If you use different work types for these patients, specify the work type for new patients in the Default Work Type field. Specify the work type for established patients in the Work Type for Established Patient field. If an established patient hasn't had a visit within the last three years, the patient is considered new. |
    | Default Image, Appointment Reason Image | Create a static resource to associate an appointment reason with an image, such as an image of a stethoscope. Then specify the resource in the Default Image field using the format resource/<ResourceName>. Leave the Appointment Reason Image field blank. |
    | Resource Type | Select either **Asset** or **Provider**. If you don’t specify a resource type, Provider is used by default. |
4. To make the appointment reason available to self-schedulers, select **Is Active**.
5. Save your changes.

#### See Also

- [Add or Edit Picklist Values](https://help.salesforce.com/s/articleView?id=platform.updating_picklists.htm&language=en_US)
- [Set Up Static Resources for Appointment Reason Records](https://help.salesforce.com/s/articleView?id=ind.admin_appointment_self_scheduling_workflow_static_resources.htm&release=264.0.0&type=5 "Set up static resources to display the images used in Omnistudio Flexcards for appointment reasons. You can only use static resources within your Salesforce org, so you can’t host content here for other apps or websites.")
- [Health Cloud Developer Guide: AppointmentReason](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/hc_sforce_api_objects_appointmentreason.htm)