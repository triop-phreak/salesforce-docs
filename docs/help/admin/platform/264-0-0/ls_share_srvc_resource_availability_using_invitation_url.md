---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dad7828797d994f17f47c5c84a8db94b660fb103d51245f1f29870433c3679f7
title: Share Service Resource Availability by Using an Invitation URL
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_share_srvc_resource_availability_using_invitation_url.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_share_srvc_resource_availability_using_invitation_url.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d844f890ff26d3f931bc5edcfffd8ab7d0f852d7764052304c6db6bed26f4b8a
description: Service resources or their assistants can share the time period during which the resources are available for appointment booking. They can define and share the appointment criteria with users by creating an invitation URL. Users can navigate to the invitation URL and book an appointment. The URL directs users to the starting week of when the service resource is available.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Share Service Resource Availability by Using an Invitation URL

Service resources or their assistants can share the time period during which the resources are available for appointment booking. They can define and share the appointment criteria with users by creating an invitation URL. Users can navigate to the invitation URL and book an appointment. The URL directs users to the starting week of when the service resource is available.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

For example:

- A wealth manager (contractor) can generate an appointment invitation URL and add the URL to their signature. Prospective clients can use this URL to book appointments.
- An equity portfolio manager (contractor) wants to share their availability three months in the future with an existing client (authenticated consumer) for portfolio review. The equity portfolio manager can generate a URL with a start date that's three months from the current date, and then share the URL with the client.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)

Note An assistant can also create an appointment invitation URL on behalf of contractors and then share the URL with clients.

Enable the resource availability sharing capability by using these flows:

Generate Appointment Invitation

By using this flow, either service resources or their assistants can generate the appointment invitation URL. Customers can customize the flow to enhance the appointment booking experience. For example, customers can either select a default work type group or service territory or skip the time slot preview page. They can also embed this flow by using the Lightning App builder and launch the flow from an authenticated consumer’s accounts page.

![Embedded Generate appointment invitation flow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/scheduler/images/ls_embedded_invitation_generation_flow.png)

Book Appointment from Invitation

With this feature, users can book appointments by using the appointment invitation URL. Customers can customize this flow according to their requirement.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)

Note Both Generate Appointment Booking and Book Appointment from Invitation flows don’t consider account’s visiting hours and resource preferences.

Watch the video to see how to share service resource availability by Using an Invitation URL.

If you aren’t able to watch the view in full screen, open the video on a new tab: [![Watch video](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/resources-global/_corporate/images/play_btn.png) Share Service Resource Availability by Using an Invitation URL](https://salesforce.vidyard.com/watch/ofbw2V7Dd5uZNozLpV8hPr).

- **[Create an Invitation URL Prefix for Community Sites](https://help.salesforce.com/s/articleView?id=platform.ls_create_invitation_url_prefix.htm&release=264.0.0&type=5)**  
    To generate an appointment invitation URL, create a URL prefix first. Then enter the URL prefix in the InvitationURLPrefix flow variable of the Select Service Appointment Time flow screen component.
- **[Create a Quick Action to Launch the Flow](https://help.salesforce.com/s/articleView?id=platform.ls_create_flow_action.htm&release=264.0.0&type=5)**  
    With quick actions, you can launch and navigate through workflows and perform a series of actions with just a few clicks. For example, to generate invitations quickly, create a quick action for generating the appointment invitation flow.
- **[AddFlow Quick Action to Service Resource Record Pages](https://help.salesforce.com/s/articleView?id=platform.ls_add_generate_appnt_invitation_quick_action.htm&release=264.0.0&type=5)**  
    To launch the generate appointment invitation flow from the Service Resource record page, add the flow quick action to the Service Resource record page.
- **[Generate an Appointment Invitation URL](https://help.salesforce.com/s/articleView?id=platform.ls_generate_appnt_invitation_url.htm&release=264.0.0&type=5)**  
    Generate appointment invitation URLs to share with your customers. Customers can use appointment invitation URLs to quickly book an appointment.
- **[Generate an Appointment Invitation URL for a Customer Website](https://help.salesforce.com/s/articleView?id=platform.ls_create_appnt_invitation_url_for_customer_website.htm&release=264.0.0&type=5)**  
    You can generate an appointment invitation URL that directly opens within a customer portal via Lightning Out.
- **[Book a Service Appointment by Using an Appointment Invitation URL](https://help.salesforce.com/s/articleView?id=platform.ls_book_srvc_appnt_using_invitation_url.htm&release=264.0.0&type=5)**  
    Use the appointment invitation URL to book service appointments.
- **[Service Resource Availability Sharing by Using an Actionable List](https://help.salesforce.com/s/articleView?id=platform.ls_send_appt_invt_url_using_actionable_list.htm&release=264.0.0&type=5)**  
    Make it easy and convenient for potential customers to book appointments with service resources. Use the actionable list to create an appointment invitation URL with a service resource’s availability and share the invitation URL with the potential customers via email. You can also use the actionable list to track the appointments that were booked by using that appointment invitation URL.