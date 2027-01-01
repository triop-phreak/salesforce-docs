---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2fad2111af12c2643165cbc59b60e12da3818e43135e7dae8632a550e59c72f6
title: Partner Contact Center
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_pcc_voice.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_pcc_voice.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2cd7176f229dbb8c88670cb1fa85442768c555b192c0b33ad818cc3bc613ef0c
description: Connect a third-party contact center, such as Amazon Connect, with Salesforce by using Partner Contact Center (formerly Salesforce Voice with Telephony Providers and Service Cloud Voice). Explore enhancements to voice capabilities for inbound service and proactive outbound engagement.
products:
  - Cross Cloud
release: "264"
---
# Partner Contact Center

Connect a third-party contact center, such as Amazon Connect, with Salesforce by using Partner Contact Center (formerly Salesforce Voice with Telephony Providers and Service Cloud Voice). Explore enhancements to voice capabilities for inbound service and proactive outbound engagement.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note Salesforce Voice with Telephony Providers (formerly Service Cloud Voice) is now Partner Contact Center. You may see references to telephony models including Salesforce Voice with Amazon Connect, Salesforce Voice with Partner Telephony, and Salesforce Voice with Partner Telephony from Amazon Connect in Salesforce applications, documentation, and release notes.

- **[Use Setup with Agentforce to Manage Contact Center Users](https://help.salesforce.com/s/articleView?id=release-notes.rn_voice_agentforce_setup.htm&release=264.0.0&type=5)**  
    Using Setup with Agentforce, chat with an AI agent to add or remove users from your contact center and set up any quick connect configurations. Instead of navigating through multiple Setup menus, prompt the agent to describe what you need and accomplish your tasks without excessive clicks.
- **[Access Your Phone Book Anytime from the Omni-Channel Widget](https://help.salesforce.com/s/articleView?id=release-notes.rn_voice_phonebook_anytime.htm&release=264.0.0&type=5)**  
    Your service reps can now open the contacts configured in their Amazon Connect contact center directly from the Omni-Channel widget, whether or not they're on a call. Service reps can search the directory and place a call to their contacts anytime during their shift. Previously, the phone book was only visible during an active call while initiating a transfer or conference.
- **[Keep an Audit Trail of Voice Call Record Changes (Pilot)](https://help.salesforce.com/s/articleView?id=release-notes.rn_voice_field_history.htm&release=264.0.0&type=5)**  
    Track changes to fields on the VoiceCall object. Select and monitor up to 20 fields. When a tracked field changes, a log entry captures the old value, the new value, the user who made the change, and the date and time. Activity fields aren't supported for history tracking.
- **[Sync All Amazon Connect Queue Types to Your Contact Center](https://help.salesforce.com/s/articleView?id=release-notes.rn_voice_queu_sync.htm&release=264.0.0&type=5)**  
    Configure and sync voice-only, messaging-only, and mixed (voice and messaging) Amazon Connect queues to contact center groups. When you add, update, or remove queues, channel mapping automatically enables or removes the appropriate voice and chat channels. Use contact center version 22.0 or later for messaging queue support. Previously, queue sync enabled only voice channels, which could leave chat channels orphaned and cause inconsistent routing profiles.
- **[Opt into Additional AI Features with Amazon Connect Customer (Now Off by Default)](https://help.salesforce.com/s/articleView?id=release-notes.rn_voice_connect_customer.htm&release=264.0.0&type=5)**  
    Amazon has introduced Amazon Connect Customer, an optional feature set that brings additional AI capabilities to your contact center. Previously, the AI capabilities were turned on by default, but now they are an opt-in service. You can choose to turn on Connect Customer at an additional cost if it fits your business needs.
- **[Keep Reps Informed During Regional Switches for Amazon Connect Disaster Recovery](https://help.salesforce.com/s/articleView?id=release-notes.rn_voice_acgr_disaster_recovery.htm&release=264.0.0&type=5)**  
    Reduce confusion during regional switches by giving your reps real-time notifications during outages. A region indicator also displays the connected contact center region at all times. Additionally, for manually integrated contact centers, you can configure rep statuses to automatically go offline after a region switch if required.
- **[Manage Your Caller Identity Directly with Autonomous Phone Number Assignment](https://help.salesforce.com/s/articleView?id=release-notes.rn_voice_phone_assign2.htm&release=264.0.0&type=5)**  
    Your reps can procure and assign local or standard company phone numbers to themselves without waiting for admin assistance. They can release a phone number and free it up for others once it's no longer needed. Reps also have the flexibility to switch between numbers based on the specific business requirements.
- **[Record Personalized Voicemail Greetings for Inbound Calls](https://help.salesforce.com/s/articleView?id=release-notes.rn_voice_personal_greetng2.htm&release=264.0.0&type=5)**  
    Deliver personalized calling experiences with prerecorded voicemail greetings that play when your reps can't take an inbound call. Reps can record up to 10 greetings to meet specific requirements. Any messages left by the callers are stored in your rep's personal voicemail box for review at any time. If your reps have assigned phone numbers to themselves, they can link them to specific voicemail greetings to provide the most relevant message.
- **[Boost Rep Productivity with Voicemail Drop for Outbound Calls](https://help.salesforce.com/s/articleView?id=release-notes.rn_voice_voicemail_drop2.htm&release=264.0.0&type=5)**  
    When an outbound call reaches voicemail, your reps can leave a prerecorded message and disconnect the call. They can drop a default recording or select from several options to deliver the most relevant message. As it plays in the background, your reps can move on to the next task immediately, increasing productivity.
- **[Sentiment Journey for Salesforce Voice Is Now Available Worldwide](https://help.salesforce.com/s/articleView?id=release-notes.rn_voice_sentiment_journey_global.htm&release=264.0.0&type=5)**  
    Understand how customer sentiment changes throughout a call, no matter where your contact center operates. Sentiment Journey was previously available only for Salesforce orgs in North America. It's now available in all regions for Salesforce Voice with Amazon Connect and Salesforce Voice with Partner Telephony from Amazon Connect. To use Sentiment Journey with Salesforce Voice with Partner Telephony outside North America, contact Salesforce Customer Support.
- **[Get the Latest Enhancements for Your Amazon Connect Contact Center](https://help.salesforce.com/s/articleView?id=release-notes.rn_voice_cc22.htm&release=264.0.0&type=5)**  
    Update your contact center to version 22.0. This version improves the reliability of real-time transcription, keeps voice call records accurate for calls that never connect, and strengthens security and emergency address validation. To test the updates before they go live in production, deploy them to your sandbox first.
- **[Stabilize Rep Experience by Preventing Calls Before Reps Are Ready](https://help.salesforce.com/s/articleView?id=release-notes.rn_voice_connector_readiness_check.htm&release=264.0.0&type=5)**  
    Keep Omni-Channel from assigning work to your Salesforce Voice with Partner Telephony reps before their telephony connector has fully loaded. Voice Connector Readiness Check lets reps know that Salesforce is still working to make them available and prevents them from receiving work until single sign-on (SSO) is complete and their Voice connector is ready. By default, an additional base-level check makes sure that reps are accurately configured for the contact center before they can access voice or blended (voice plus other channel) presence statuses.
- **[Enable Flexible Call Recording Control Within Conversations via Toolkit API](https://help.salesforce.com/s/articleView?id=release-notes.rn_agentforce_voice_pause_resume_recording_with_api.htm&release=264.0.0&type=5)**  
    Salesforce developers and admins can now use the Salesforce Voice Toolkit API to pause and resume call recordings without the Control Call Recording user permission. Previously, these users needed this permission. This permission is still required to use the pause and resume controls in the Salesforce UI.
- **[Get the Latest Enhancements for Your Amazon Connect Contact Center](https://help.salesforce.com/s/articleView?id=release-notes.rn_voice_cc22_1.htm&release=264.0.0&type=5)**  
    Update your contact center to version 22.1. This version simplifies the setup for authenticating Amazon Connect to Salesforce connections to support Real-Time Streaming for Agentforce Voice.