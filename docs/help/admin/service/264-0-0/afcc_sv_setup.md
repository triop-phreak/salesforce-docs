---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6f7aaec421f72befc1698fb212d2c1941831bba2b73f32b1aa30b08b2a9721ea
title: Set Up Salesforce Voice
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/afcc_sv_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.afcc_sv_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d6a84c828829f1c0886f7706853bb5100a93fb28a927e9e48c287e372c82cc47
description: Get up and running with Salesforce Voice in Agentforce Contact Center.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Set Up Salesforce Voice

Get up and running with Salesforce Voice in Agentforce Contact Center.

### Required Editions

This article applies to:

Salesforce Voice (Native Telephony)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the user interfaces, editions, and add-ons that support Voice solutions by Salesforce.">View supported editions</a>.</td></tr></tbody></table>

- **[Considerations](https://help.salesforce.com/s/articleView?id=service.afcc_sv_begin.htm&release=264.0.0&type=5)**  
    Check out a few do’s and don'ts before you start using Salesforce Voice (Native Telephony), including tips for moving from Salesforce Voice with Telephony Providers (formerly known as Service Cloud Voice).
- **[Network Requirements for Agentforce Contact Center](https://help.salesforce.com/s/articleView?id=service.afcc_sv_network_reqs.htm&release=264.0.0&type=5)**  
    Agentforce Contact Center Voice sends call audio over a relay connection with no fallback path. A restrictive firewall, proxy, or VPN can block the audio path and cause error E-1002.
- **[Disaster Recovery in Contact Center](https://help.salesforce.com/s/articleView?id=service.afcc_sv_disaster_recovery.htm&release=264.0.0&type=5)**  
    The Contact Center native telephony voice uses in-region high availability and cross-region disaster recovery to keep calling available. Learn what to expect during a disruption.
- **[Assign Permission Sets for Agentforce Contact Center](https://help.salesforce.com/s/articleView?id=service.afcc_sv_user_perms.htm&release=264.0.0&type=5)**  
    Use permission sets to control access to your Agentforce Contact Center.
- **[Provision a New Phone Number in Salesforce Voice](https://help.salesforce.com/s/articleView?id=service.afcc_sv_procure_number.htm&release=264.0.0&type=5)**  
    Claim a number to make and receive calls from the Agentforce Contact Center.
- **[Port Voice Numbers](https://help.salesforce.com/s/articleView?id=service.afcc_sv_port_number.htm&release=264.0.0&type=5)**  
    Move up to 100 of your existing US or Canadian long code or toll-free numbers to Salesforce in a single port request. Enter your numbers, upload the required authorization documents, and submit the request. Automated email notifications keep you updated on your numbers' status, from submission to final activation.
- **[Create a PSTN Voice Channel in Salesforce Voice](https://help.salesforce.com/s/articleView?id=service.afcc_sv_create_channel.htm&release=264.0.0&type=5)**  
    Create a voice channel for a toll free or 10-digit long code Public Switched Telephone Network (PSTN) number.
- **[Set Number as Default Caller Line Identifier](https://help.salesforce.com/s/articleView?id=service.afcc_sv_set_cli.htm&release=264.0.0&type=5)**  
    Set a 10-digit long code or toll-free number that supports outbound calling as your default Caller Line Identification (CLI) number. The CLI number must be associated with a voice channel.
- **[Manage Voice Channel Details in Salesforce Voice](https://help.salesforce.com/s/articleView?id=service.afcc_sv_edit_channel.htm&release=264.0.0&type=5)**  
    Update your call and routing settings at any time.
- **[Create an SMS Channel in Agentforce Contact Center](https://help.salesforce.com/s/articleView?id=service.afcc_sv_sms_channel.htm&release=264.0.0&type=5)**  
    Create SMS channels in Salesforce Voice linked to 10-digit long code (10DLC) number.
- **[Connect to WhatsApp Voice](https://help.salesforce.com/s/articleView?id=service.afcc_sv_whatsapp_voice.htm&release=264.0.0&type=5)**  
    Engage better with your customers and cut down on response times by enabling digital voice calls initiated directly from WhatsApp.
- **[Add AI Agents to your Agentforce Contact Center](https://help.salesforce.com/s/articleView?id=service.afcc_sv_iva.htm&release=264.0.0&type=5)**  
    Create intelligent, trusted, and customizable voice-enabled agents for your customers and employees and add them to your contact center.
- **[Add IVR to Your Omni-Channel Flow in Agentforce Contact Center](https://help.salesforce.com/s/articleView?id=service.afcc_sv_add_ivr.htm&release=264.0.0&type=5)**  
    Manage the high volume of inbound calls and automate responses to repetitive inquiries with Interactive Voice Response (IVR). IVR lets your callers use self-service options for simple tasks like making appointments, checking balances, or resetting passwords.
- **[Manage Media in Agentforce Contact Center](https://help.salesforce.com/s/articleView?id=service.afcc_sv_manage_media.htm&release=264.0.0&type=5)**  
    Upload and manage audio files centrally for use across your inbound and outbound voice experiences, including IVR prompts, welcome messages, hold music, and recording announcements. With Media Management, Salesforce admins can upload, organize, and assign .mp3 and .wav files directly within Salesforce, without relying on external storage.
- **[Enable Recording and Transcription](https://help.salesforce.com/s/articleView?id=service.afcc_sv_enable_recording_and_transcription.htm&release=264.0.0&type=5)**  
    Enhance service rep performance, improve supervisor oversight, and elevate the overall customer experience by leveraging call recordings and transcriptions.
- **[Configure Speech-to-Text Model](https://help.salesforce.com/s/articleView?id=service.afcc_sv_speech_to_text_model.htm&release=264.0.0&type=5)**  
    The speech-to-text model determines how spoken audio is processed and transcribed during voice interactions.
- **[Configure Recording and Transcription Behavior in a Flow](https://help.salesforce.com/s/articleView?id=service.afcc_sv_configure_recording_flow.htm&release=264.0.0&type=5)**  
    Gain better administrative flexibility over Contact Center operations and define specific recording requirements for different parts of a call using flow settings. Add specific actions to Omni-Channel flows to manage recording and transcription behavior for unique scenarios, such as disabling audio capture for agent interactions while maintaining transcripts for agent handoffs.
- **[Manage a Recording](https://help.salesforce.com/s/articleView?id=service.afcc_sv_manage_a_recording.htm&release=264.0.0&type=5)**  
    Download or delete a call recording.
- **[Get e911 Compliant](https://help.salesforce.com/s/articleView?id=service.afcc_sv_e911_providers.htm&release=264.0.0&type=5)**  
    Meet essential compliance and safety standards by letting your service reps contact 911 emergency services directly from their workstation in any crisis. Use Salesforce-managed services through RedSky to send calls to the nearest Public Safety Answering Point (PSAP) or to the Emergency Call Center while alerting your internal emergency response team so it can respond quickly and in a coordinated way. Or send calls through your carrier's SIP trunk to an external provider.