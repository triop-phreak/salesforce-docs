---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 58b4f1dbf9e9d948fc25ed81ab600a35c113075c18f5d5315872e47f0da3f6d5
title: Set Up Scheduling for Guest Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_set_up_guest_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_set_up_guest_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d354994a4205373ff3023e15c2a79130ec0f0236c01fddeea0f1087a285b0dc1
description: Salesforce Scheduler provides a standard flow template, Inbound New Guest Appointment, to let your unauthenticated external users (leads or prospects) quickly schedule appointments with your employees. Users can easily search for and select the right person, topic, location, and date and time for the appointment. You can either use the provided standard flow template or create a flow based on the template and then customize the new template per your business needs.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Set Up Scheduling for Guest Users

Salesforce Scheduler provides a standard flow template, Inbound New Guest Appointment, to let your unauthenticated external users (leads or prospects) quickly schedule appointments with your employees. Users can easily search for and select the right person, topic, location, and date and time for the appointment. You can either use the provided standard flow template or create a flow based on the template and then customize the new template per your business needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

Watch the video to see how to enable guest users to book appointments from Experience Cloud sites and your company websites.

If you aren’t able to watch the view in full screen, open the video on a new tab: [![Watch video](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/resources-global/_corporate/images/play_btn.png) Enable Guest Users to Book Appointments by Using Flows in Salesforce Scheduler](https://salesforce.vidyard.com/watch/U4pQed7ZTbJQG6TPMr912z).

Here are the ways to give your guest users access to the Inbound New Guest Appointment flow:

- Experience Cloud sites: Add the inbound new guest appointment flow to your Experience Cloud site.
- External websites (your company websites):
    - Add a redirect to an Experience Cloud site: Add the inbound new guest appointment flow to an Experience Cloud site page. Then, add a link to your company website to launch the Experience Cloud site page.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)
        
        Note You can register a customized domain in Salesforce to use with your site for branding.
    - Use Lightning Out: Add the inbound new guest appointment flow directly to your website by adding a Lightning Out-dependency app. Then, your users can access the inbound new guest appointment flow from your company website and also remain on your company website’s URL.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)

Note Guest users can’t modify or delete existing appointments that aren’t created by them.

To require guest users to verify their email address with a one-time password (OTP) before they book, modify, or cancel appointments, [turn on Email Verification for Guest Users](https://help.salesforce.com/s/articleView?id=platform.ls_turn_on_guest_email_verification.htm&release=264.0.0&type=5 "Require guest users to verify their email address with a one-time password (OTP) before Salesforce Scheduler saves or cancels their service appointments.").

You can also set up scheduling experiences for guest users by using APIs. For more information, see [Salesforce Scheduler Business APIs](https://developer.salesforce.com/docs/atlas.en-us.salesforce_scheduler_developer_guide.meta/salesforce_scheduler_developer_guide/salesforce_scheduler_api_overview.htm).

- **[Grant Guest Users Required User and Object Permissions](https://help.salesforce.com/s/articleView?id=platform.ls_guest_user_permissions.htm&release=264.0.0&type=5)**  
    To schedule appointments, guest users need certain user and object permissions. You can grant these permissions to guest users through the guest user profile for your Experience Cloud site.
- **[Create Sharing Rules for Guest Users Who Schedule Appointments](https://help.salesforce.com/s/articleView?id=platform.ls_guest_sharing_criteria.htm&release=264.0.0&type=5)**  
    Create criteria-based record-sharing rules to control which records are exposed to your guest users.
- **[Add the Inbound New Guest Appointment Flow to an Experience Cloud Site](https://help.salesforce.com/s/articleView?id=platform.ls_publish_inbound_guest_flow.htm&release=264.0.0&type=5)**  
    Add the Inbound New Guest Appointment flow to your Experience Cloud site so that your guest users can schedule appointments.
- **[Add Inbound New Guest Appointment Flow to Websites Using Lightning Out](https://help.salesforce.com/s/articleView?id=platform.ls_expose_flow_on_website.htm&release=264.0.0&type=5)**  
    Add a Lightning Out-dependency app to your company website (external website) to give your unauthenticated users access to the Inbound New Guest Appointment flow.
- **[Add the Inbound New Guest Appointment Flow to Websites Using Redirect](https://help.salesforce.com/s/articleView?id=platform.ls_expose_flow_on_website_using_redirect.htm&release=264.0.0&type=5)**  
    Redirect unauthenticated users from your company websites (external websites) to experience cloud sites to give access to the Inbound New Guest Appointment standard flow.
- **[Set Up Guest Service Appointment Modification](https://help.salesforce.com/s/articleView?id=platform.ls_set_up_modifying_guest_appointments.htm&release=264.0.0&type=5)**  
    Unauthenticated users (prospects) can modify or cancel their appointments after you configure the Inbound New Guest Appointment flow and Modify Guest Service Appointment flow templates. Set up the email notification templates that are sent when your users modify or cancel their service appointments.
- **[Turn On Email Verification for Guest Users](https://help.salesforce.com/s/articleView?id=platform.ls_turn_on_guest_email_verification.htm&release=264.0.0&type=5)**  
    Require guest users to verify their email address with a one-time password (OTP) before Salesforce Scheduler saves or cancels their service appointments.

#### See Also

- [Customize Standard Flow Templates](https://help.salesforce.com/s/articleView?id=platform.ls_customize_flows.htm&release=264.0.0&type=5 "The flows in Salesforce Scheduler are installed as standard flow templates. You can customize any of the flows to suit your business needs.")
- [Salesforce Scheduler Standard Flow Templates](https://help.salesforce.com/s/articleView?id=platform.ls_provided_flows.htm&release=264.0.0&type=5 "The Salesforce Scheduler standard flow templates walk users or customers through scheduling, modifying, and canceling appointments.")