---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 00f7ae422988fd21877ef93a961ded8bf194ae8ea9828cd6f31bfb33e54efb69
title: Set Up Twilio for Remote Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_remote_engagement_twilio.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_remote_engagement_twilio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 60eac78724e352dbe772b8289e6e4368b143afa7bd4f7ad1e4d5ca6f15ad74e0
description: Use Twilio as a service provider for remote sessions. Finish setting up the Twilio account by updating the named and external credentials included in the Life Sciences Customer Engagement managed package. Set up an Experience Cloud site so that healthcare professionals (HCPs) can join remote sessions. Make sure that participants can connect to video calls by adding Twilio WSS endpoints as trusted URLs in your Salesforce org. Use the Admin Console to define video call settings and add phone numbers.
products:
  - Life Sciences
release: "264"
---
# Set Up Twilio for Remote Engagement

Use Twilio as a service provider for remote sessions. Finish setting up the Twilio account by updating the named and external credentials included in the Life Sciences Customer Engagement managed package. Set up an Experience Cloud site so that healthcare professionals (HCPs) can join remote sessions. Make sure that participants can connect to video calls by adding Twilio WSS endpoints as trusted URLs in your Salesforce org. Use the Admin Console to define video call settings and add phone numbers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

- **[Configure Twilio Credentials](https://help.salesforce.com/s/articleView?id=ind.lsc_remote_engagement_configure_twilio_credentials.htm&release=264.0.0&type=5)**  
    The Life Sciences Customer Engagement managed package includes the named and external credentials for Twilio. To finalize the setup, add authentication parameters such as the Twilio account ID, authorization token, API key, and secrets.
- **[Set Up an Experience Cloud Site for Remote Engagement](https://help.salesforce.com/s/articleView?id=ind.lsc_remote_engagement_experience_cloud_setup.htm&release=264.0.0&type=5)**  
    Set up a customer portal for your Salesforce org so that healthcare professionals (HCPs) can join remote sessions and provide remote signatures. Grant the Access Remote Engagement for Digital Experience permission set to the site's guest user profile so that HCPs can join video calls without logging in. Optionally, create a profile and add it as a member to the portal to support portal access for other users.
- **[Add the Video Call Recordings List to the Visit Page](https://help.salesforce.com/s/articleView?id=ind.lsc_remote_engagement_add_visit_page_video_call_recordings_list.htm&release=264.0.0&type=5)**  
    To make video call recordings for visits available to your users, add a related list to the visit record page.
- **[Set Up Trusted Twilio URLs](https://help.salesforce.com/s/articleView?id=ind.lsc_remote_engagement_assign_trusted_twilio_urls.htm&release=264.0.0&type=5)**  
    To support video calls, add Twilio WSS endpoints as trusted URLs in your Salesforce org. These trusted URLs allow attendees to join video calls and reps to start video calls from Salesforce.
- **[Configure Video Call Settings with Twilio](https://help.salesforce.com/s/articleView?id=ind.lsc_remote_engagement_configure_video_call_settings.htm&release=264.0.0&type=5)**  
    To support remote sessions with Twilio, configure video call settings in the Admin Console. These settings help you define and manage specific details about how your users can access and interact with remote sessions.
- **[Add Video Call Phone Numbers for Twilio](https://help.salesforce.com/s/articleView?id=ind.lsc_remote_engagement_add_video_call_phone_numbers.htm&release=264.0.0&type=5)**  
    To allow users to join remote sessions from their phones, define dial-in options for Twilio.
- **[Configure Video Call Terms and Conditions](https://help.salesforce.com/s/articleView?id=ind.lsc_remote_engagement_configure_video_call_terms.htm&release=264.0.0&type=5)**  
    Add terms and conditions that participants must review and accept upon joining a video call.