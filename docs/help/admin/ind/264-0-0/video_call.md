---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d766431ea7be641ecdf93286b1fb935d04410c541563b23d5e8be04ebe4f6c8b
title: Virtual Calls
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/video_call.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.video_call.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7373d607180d8d7a75daea3d2debe117efeb35f48fbba2caadad02f6966201f0
description: With Virtual Calls, you can enable communication from anywhere.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Virtual Calls

With Virtual Calls, you can enable communication from anywhere.

Transportation barriers, geographic barriers, mobility barriers, and limited appointment availability are significant obstacles to communicating with customers in person. Increase access by enabling Virtual Calls between consumers. Make it even more convenient for customers by providing self-service scheduling, automated appointment notifications, and easy access links to the video platform.

- **[Get Your Org Ready for Virtual Calls](https://help.salesforce.com/s/articleView?id=ind.video_call_get_your_org_ready.htm&release=264.0.0&type=5)**  
    Enable and configure the required supporting features for Virtual Calls.
- **[Amazon Account Requirements](https://help.salesforce.com/s/articleView?id=ind.video_call_bring_your_own_amazon_account.htm&release=264.0.0&type=5)**  
    Virtual Calls uses Amazon EventBridge API Destinations to connect events from Amazon Chime SDK to Salesforce Platform Events. Use your own Amazon Account to set up Virtual Calls.
- **[Considerations for Video Appointments with Amazon Chime](https://help.salesforce.com/s/articleView?id=ind.ls_considerations_video_appnts_with_amazon_chime.htm&release=264.0.0&type=5)**  
    Here are some things to keep in mind when you set up video appointments with Amazon Chime.
- **[Enable Video Calls](https://help.salesforce.com/s/articleView?id=ind.video_call_enable.htm&release=264.0.0&type=5)**  
    Enable Video Calls so that you can set up video appointments.
- **[Connect Amazon to Salesforce](https://help.salesforce.com/s/articleView?id=ind.video_call_connect_amazon_to_salesforce.htm&release=264.0.0&type=5)**  
    Create a connected app to connect Amazon to Salesforce. A connected app is a framework that enables an external application to integrate with Salesforce using APIs and standard protocols such as OAuth.
- **[Configure External Video Service](https://help.salesforce.com/s/articleView?id=ind.video_call_configure_external_video_service.htm&release=264.0.0&type=5)**  
    Virtual Calls integrates with Amazon Web Services (AWS) Chime SDK to offer your users an easy-to-use, feature-rich video platform. You must work with your AWS admin to complete the integration.
- **[Create a Named Credential for Virtual Calls](https://help.salesforce.com/s/articleView?id=ind.video_call_create_a_named_credential.htm&release=264.0.0&type=5)**  
    Create a named credential to specify the URL of an AWS Chime callout endpoint and its required authentication parameters. Then specify the named credential as a callout endpoint to let Salesforce handle all authentication to AWS Chime.
- **[Add Video Appointment Types](https://help.salesforce.com/s/articleView?id=ind.video_call_add_video_appointment_types.htm&release=264.0.0&type=5)**  
    To differentiate video calls from other types of service appointments, add Video picklist values to the Default Appointment Type Picklist.
- **[Configure Virtual Calls](https://help.salesforce.com/s/articleView?id=ind.video_call_configure.htm&release=264.0.0&type=5)**  
    Now that you have connected the AWS account to Salesforce, you can configure the Virtual Calls utility. Input the appointment types that use the video feature, choose a transcription type, and provide the storage place for transcripts.
- **[Enable Transcription of Virtual Calls](https://help.salesforce.com/s/articleView?id=ind.video_call_transcription.htm&release=264.0.0&type=5)**  
    Virtual Calls use Amazon Transcribe or Amazon Transcribe Medical to provide real-time audio transcriptions. These text captions can be displayed in the video interface to improve accessibility.
- **[Add the Video Call Component to the App Utility Bar](https://help.salesforce.com/s/articleView?id=ind.video_call_add_component_to_app_utility_bar.htm&release=264.0.0&type=5)**  
    Make it easy for your users to join a video call by adding the video call component to the Salesforce utility bar.
- **[Virtual Calls Self Service](https://help.salesforce.com/s/articleView?id=ind.video_call_self_service.htm&release=264.0.0&type=5)**  
    Make Virtual Calls even more convenient for customers by creating an Experience site with self-scheduling. Provide an intuitive video platform, automated appointment notifications, and easy access links for authenticated and guest users.
- **[Setup an Email Appointment Link for Authenticated Users](https://help.salesforce.com/s/articleView?id=ind.video_call_email_link_authenticated.htm&release=264.0.0&type=5)**  
    Let your patients know with an automated email that their appointment is confirmed. Provide a convenient button in the email to access your Experience Cloud site.
- **[Set Up an Email Appointment Link for Guest Users](https://help.salesforce.com/s/articleView?id=ind.video_call_email_link_guest.htm&release=264.0.0&type=5)**  
    Confirm a guest user’s appointment with an automated email that includes a button to access your Experience Cloud site where they can access their video visit.