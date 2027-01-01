---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3ddda6bfe3d2ba3c3a834aed0af4d08f1ba7263a6ab647a399224d7faa7782f0
title: Set Up Virtual Appointments With AWS Chime
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_set_up_virtual_appt_aws.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_virtual_appt_aws.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 17ce83355cdc00dca1123cfe21f5977159b0afab88057b61eeb26cfaf210102b
description: After you configure Salesforce Scheduler for Education Cloud, set up virtual appointments with Amazon Web Services (AWS) Chime SDK to add audio and video capabilities to the learners' portal.
products:
  - Education
release: "264"
---
# Set Up Virtual Appointments With AWS Chime

After you configure Salesforce Scheduler for Education Cloud, set up virtual appointments with Amazon Web Services (AWS) Chime SDK to add audio and video capabilities to the learners' portal.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Editions Needed"><caption>Editions Needed</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

Make sure that your Salesforce Scheduler setup includes user permissions and appointment data configuration. See [Set Up Salesforce Scheduler for Education Cloud](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_scheduler.htm&release=264.0.0&type=5 "Enable Salesforce Scheduler for Education Cloud, and configure sharing and permissions settings. Then, create the supporting data types for appointment data modeling.") and [Set Up Appointment Data Manually](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_appointment_data.htm&release=264.0.0&type=5 "Understand and manually set up all the required objects in Education Cloud for appointment scheduling.").

When staff members join an AWS Chime call, they have the moderator role, which gives them more control over the meeting than learners who join as regular attendees. For example, moderators can mute all participants, or end the meeting for everyone.

As a best practice, meeting hosts should always verbally inform attendees at the start of the meeting or in advance of the meeting if they are going to record it. We recommend that meeting attendees be informed how the video will be recorded, used, and shared.

Meeting hosts should also offer attendees options to participate without having their image or voice recorded, such as allowing them to attend with no video or audio, and the option to pose questions only in the text chat window. There are numerous reasons a meeting participant may choose to have their video or audio off, including but not limited to: fatigue from constant video engagement, concerns about personal appearance, competing obligations to care for family members, desire for privacy about their physical location or with whom they live, weak or lack of internet connection, and more. All of these may disproportionately affect historically marginalized or underrepresented communities.

- **[Check Virtual Call Licenses and Permissions for Education Cloud](https://help.salesforce.com/s/articleView?id=sfdo.ec_virtual_call_licenses_perms.htm&release=264.0.0&type=5)**  
    To configure virtual calls for self-service, admins require specific licenses and permissions.
- **[Amazon Account Requirements for Virtual Calls](https://help.salesforce.com/s/articleView?id=sfdo.ec_amazon_account_req.htm&release=264.0.0&type=5)**  
    Understand the requirements for using your Amazon Account for Virtual Calls.
- **[Enable Virtual Calls](https://help.salesforce.com/s/articleView?id=sfdo.ec_enable_virtual_calls.htm&release=264.0.0&type=5)**  
    Before you enable Virtual Calls, confirm that you configured Salesforce Scheduler.
- **[Connect Amazon to Salesforce](https://help.salesforce.com/s/articleView?id=sfdo.ec_connect_amazon_sf.htm&release=264.0.0&type=5)**  
    To use Virtual Calls in Education Cloud, create a connected app to connect Amazon to Salesforce.
- **[Set Up Video Call Service for Virtual Calls](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_video_call_service.htm&release=264.0.0&type=5)**  
    To use the Virtual Calls feature, deploy AWS Services via the AWS Console or AWS Command Line Interface.
- **[Create Named Credentials for Virtual Calls](https://help.salesforce.com/s/articleView?id=sfdo.ec_create_named_credentials.htm&release=264.0.0&type=5)**  
    Create a named credential to enter the URL of an AWS Chime callout endpoint and its required authentication parameters. Then, enter the named credential as a callout endpoint to let Salesforce handle all authentication to AWS Chime.
- **[Create a Page for Virtual Calls on Your Experience Site](https://help.salesforce.com/s/articleView?id=sfdo.ec_create_page_virtual_calls_exp_site.htm&release=264.0.0&type=5)**  
    Virtual Calls requires a separate page on your Experience site to add a component for it.
- **[Configure Virtual Calls](https://help.salesforce.com/s/articleView?id=sfdo.ec_config_virtual_calls.htm&release=264.0.0&type=5)**  
    After you set up your AWS account and connection to Salesforce, configure video appointments.
- **[Add the Video Call Component to Your App Utility Bar](https://help.salesforce.com/s/articleView?id=sfdo.ec_add_video_call_utility.htm&release=264.0.0&type=5)**  
    Make it easy for your users to join a virtual call by adding the video call component to the Salesforce utility bar.