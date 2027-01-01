---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4626ea5f8450782a647ef64eae9366eb33e424fe28220b8653c7bd791ede11b2
title: Remote Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_remote_engagement.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_remote_engagement.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f73242420b45786480fc3f079cef20c242cf2540e058ac9405f3b7caa9035126
description: Remote engagement facilitates virtual meetings by providing tools to start and manage remote visits with healthcare professionals (HCPS) and healthcare organizations (HCOs). When users schedule remote visits, healthcare professionals receive invitations with the necessary details such as the meeting link and passcode. During the meeting, users can manage participants, share screens, and capture signatures, streamlining virtual interactions and eliminating the need for in-person visits.
products:
  - Life Sciences
release: "264"
---
# Remote Engagement

Remote engagement facilitates virtual meetings by providing tools to start and manage remote visits with healthcare professionals (HCPS) and healthcare organizations (HCOs). When users schedule remote visits, healthcare professionals receive invitations with the necessary details such as the meeting link and passcode. During the meeting, users can manage participants, share screens, and capture signatures, streamlining virtual interactions and eliminating the need for in-person visits.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

- **[Service Providers for Remote Engagement](https://help.salesforce.com/s/articleView?id=ind.lsc_remote_engagement_service_providers_comparison.htm&release=264.0.0&type=5)**  
    Review the benefits of Twilio and Microsoft Teams to select the right collaboration platform for remote engagement sessions. Make an informed decision based on your compliance requirements, tracking needs, and collaboration preferences. To provide flexibility for your field teams, use both Twilio and Microsoft Teams as service providers.
- **[Get Your Org Ready for Remote Engagement](https://help.salesforce.com/s/articleView?id=ind.lsc_remote_engagement_get_ready.htm&release=264.0.0&type=5)**  
    Before you get started with remote engagement, complete a few tasks to prepare your org.
- **[Mobile App Configuration for Remote Engagement](https://help.salesforce.com/s/articleView?id=ind.lsc_remote_engagement_dbschema_metadata.htm&release=264.0.0&type=5)**  
    Set up object metadata cache configurations for Life Sciences remote engagement objects. Generate a metadata cache to package the object schema configuration that the Life Sciences Cloud mobile app uses for online and offline access. This configuration defines how the mobile app fetches and stores the necessary metadata when a network connection is unavailable.
- **[Set Up Twilio for Remote Engagement](https://help.salesforce.com/s/articleView?id=ind.lsc_remote_engagement_twilio.htm&release=264.0.0&type=5)**  
    Use Twilio as a service provider for remote sessions. Finish setting up the Twilio account by updating the named and external credentials included in the Life Sciences Customer Engagement managed package. Set up an Experience Cloud site so that healthcare professionals (HCPs) can join remote sessions. Make sure that participants can connect to video calls by adding Twilio WSS endpoints as trusted URLs in your Salesforce org. Use the Admin Console to define video call settings and add phone numbers.
- **[Set Up Microsoft Teams for Remote Engagement](https://help.salesforce.com/s/articleView?id=ind.lsc_remote_engagement_microsoft_teams.htm&release=264.0.0&type=5)**  
    Use Microsoft Teams as the collaboration platform for remote engagement sessions. Sales reps planned visits in Life Sciences Customer Engagement to generate Microsoft Teams meeting links and send email invitations and calendar events. To reduce friction and align with organizational requirements, healthcare professionals (HCPs) join remote sessions by using their existing Microsoft Teams accounts.
- **[Set Up Invitation Emails for Remote Engagement](https://help.salesforce.com/s/articleView?id=ind.lsc_remote_engagement_set_up_invitation_emails.htm&release=264.0.0&type=5)**  
    Set up email templates to send invitation emails to attendees automatically when field users create planned visits. Send follow-up emails notifying attendees of any changes to the visit.
- **[Set Up Remote Signatures for Remote Engagement](https://help.salesforce.com/s/articleView?id=ind.lsc_remote_engagement_set_up_signatures.htm&release=264.0.0&type=5)**  
    Enable your field reps to capture signatures from healthcare professionals (HCPs) during remote visits. Hosts can trigger requests to capture signatures for direct-to-practitioner products, samples, product discussions, or consent.