---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9f2b0306f822b799b39f319c38006d027f1cd633b24608f53cbb5d39f7500be6
title: Generate an Appointment Invitation URL
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_generate_appnt_invitation_url.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_generate_appnt_invitation_url.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d26319e3927431e423905995563b749149df7cbe6dfdc36aa38fa59c17d1d251
description: Generate appointment invitation URLs to share with your customers. Customers can use appointment invitation URLs to quickly book an appointment.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Generate an Appointment Invitation URL

Generate appointment invitation URLs to share with your customers. Customers can use appointment invitation URLs to quickly book an appointment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

Watch the video to see how to generate an appointment invitation URL and book appointments using that invitation URL.

If you aren’t able to watch the view in full screen, open the video on a new tab: [![Watch video](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/resources-global/_corporate/images/play_btn.png) Generate an Appointment Invitation URL and Book Appointments Using Invitation URL](https://salesforce.vidyard.com/watch/QFepfJNdsfRCQXoS9W2BKZ).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d29937e81">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29937e81 ">To generate an appointment invitation URL:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29937e81 ">
              <p>Create, Edit, and Delete on Appointment Invitation object</p>
              <p>AND</p>
              <p>Visible
                field-level security access on the Appointment Invitation field of the Service Appointment
                object.</p>
              <p style="margin-bottom:0;">If the Schedule Appointment Using Engagement Channel setting is enabled, then
                Read on the Engagement Channel Type object.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29937e81 ">To access an appointment type:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29937e81 ">Read and Edit on the Appointment Invitation Field-Level Security.</td>

          </tr>
        </tbody>
      </table>

Before you generate an appointment invitation URL, add the URL prefix in the InvitationURLPrefix flow variable. For more information, see [Create an Invitation URL Prefix for Community Sites](https://help.salesforce.com/s/articleView?id=platform.ls_create_invitation_url_prefix.htm&release=264.0.0&type=5 "To generate an appointment invitation URL, create a URL prefix first. Then enter the URL prefix in the InvitationURLPrefix flow variable of the Select Service Appointment Time flow screen component."). After you specify the prefix in the flow, activate the flow.

1. From the App Launcher, find and select the Salesforce Scheduler Setup app.
2. On the Service Resources tab, select a service resource.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)
    
    Note The Service Resource tab shows only the records that the logged-in user has access to.
3. On the record page, click the quick action to generate an appointment invitation.
    
    In the Select Appointment Invitee page, the Participant Service Resource field is auto-populated with the selected service resource.
4. Click **Next**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)
    
    Note If you want to create the invitation URL for another service resource, change the auto-populated resource to the required resource.
5. Select a work type group, and then click **Next**.
6. Select an appointment type or an engagement channel, such as **Phone**, **Video**, or **At a Branch**, and then click **Next**.
    
    If you’ve enabled the Schedule Appointments with Engagement Channel setting, then Salesforce Scheduler replaces the Select Appointment Type page with the Select Engagement Channel Type page.
7. Select an appointment location:
    1. Enter an address, city, or ZIP code.
    2. Select the radius; the range is 5–100 miles or 10–200 kilometers.
        
        The Maps and Location Services permission is enabled in Enterprise editions by default.
        
        A list of all active service territories that are associated with the selected appointment topic, including the branch name, address, and operating hours appears.
8. Click **Next**.
    
    When you select an appointment location, the service resource is available for appointments only in the selected service territory.
9. If necessary, select a start date and an end date for the appointment booking and an expiration date for the appointment invitation URL.
    
    The Start date field defaults to the current date.
10. If necessary, to deactivate the URL, deselect **Active**, and then click **Next**.
    
    The Active checkbox is selected by default.
11. For multi-resource scheduling, expand Manage Service Resources.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)
    
    Note You can add multiple resources only when Multi-Resource Scheduling is enabled and Disable Multi-Resource Scheduling design attribute is set to False.
12. In the Add Service Resource field, search for and add other required or optional service resources for the appointment.
    
    For example, a wealth manager and another resource (a real estate specialist) can share joint availability.
13. Review the available time slots based on the inputs that you provided.
    
    The Availability Calendar shows only the time slots that are available between the shared start and end dates. You can use ​​![previous week icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/scheduler/images/ls_previous_icon.png) and ![next week icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/scheduler/images/ls_next_icon.png) to move to the previous week and next week, respectively. Use ![first week icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/scheduler/images/ls_first_week_icon.png) and ![last week icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/scheduler/images/ls_last_week_icon.png) to go to the first week and last week of availability, respectively.
14. Click **Next**.
    
    The Review URL for Appointment Booking page shows the generated appointment invitation URL.
15. To copy the appointment invitation URL, click **Copy to Clipboard**.

Share the copied URL with users to book appointments or add the URL to your email signature.

#### See Also

- [Grant Guest Users Required User and Object Permissions](https://help.salesforce.com/s/articleView?id=platform.ls_guest_user_permissions.htm&release=264.0.0&type=5 "To schedule appointments, guest users need certain user and object permissions. You can grant these permissions to guest users through the guest user profile for your Experience Cloud site.")