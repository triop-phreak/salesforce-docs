---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f3d6cbbe0d517afe66c6e324d763ece46c46798f1138ed52dc8dd986489e843e
title: Customize Salesforce Voice
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/afcc_sv_customize.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.afcc_sv_customize.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 54e5661d40958fb80c36ec490dd6e301b7b90c4e36e71a4274e8a010fc11e01c
description: You have successfully completed all the necessary setup tasks, and Salesforce Voice in Agentforce Contact Center is now operational. While it is not mandatory, you have the option to customize Salesforce Voice further, unlocking advanced capabilities that can significantly enhance the overall experience for your customers, reps, and supervisors.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Customize Salesforce Voice

You have successfully completed all the necessary setup tasks, and Salesforce Voice in Agentforce Contact Center is now operational. While it is not mandatory, you have the option to customize Salesforce Voice further, unlocking advanced capabilities that can significantly enhance the overall experience for your customers, reps, and supervisors.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the user interfaces, editions, and add-ons that support Voice solutions by Salesforce.">View supported editions</a>.</td></tr></tbody></table>

- **[Transfer to External Number in Agentforce Contact Center](https://help.salesforce.com/s/articleView?id=service.afcc_sv_transfer_external_number.htm&release=264.0.0&type=5)**  
    Transfer to External Number connects an inbound caller to an external number—a person or a system—directly from an Omni-Channel Flow and resumes the flow after the external leg ends. Route callers to a payment system, a remote rep, an interpreter, or a partner desk. Use per-participant Dual-Tone Multi-Frequency (DTMF) routing to keep sensitive keypad entries private from your reps. The flow stays in control of the interaction, so you can continue treatment, such as prompts, routing, or record updates, after the external party hangs up.
- **[Warm Transfer to IVR Flow](https://help.salesforce.com/s/articleView?id=service.afcc_sv_warm_transfer_ivr_flow.htm&release=264.0.0&type=5)**  
    Reps can initiate a call transfer to an active Omni-Channel flow instead of a queue or another rep. Depending on how the flow is built, the flow can play prompts and collect keypad input while the rep stays on the line, route the caller to a specialist, or both. The flow drives the interaction while it runs, and when the flow completes without routing, control returns to the rep to continue the conversation with the caller. This gives reps a declarative way to bring IVR treatment—consistent disclosures, validated data capture, routing—into a live conversation, instead of reading scripts manually or searching for the right specialist.
- **[Create a Call Origination Flow](https://help.salesforce.com/s/articleView?id=service.afcc_sv_call_origination_flow.htm&release=264.0.0&type=5)**  
    Automate business workflows, including updating the Caller ID (CLI) shown to the customer, by evaluating real-time CRM data, rather than relying on one static, org-wide number. The flow runs in headless configuration and synchronously right after a rep places an outbound call, before the call reaches the carrier, so the CLI is resolved automatically per call with no effort from the rep.
- **[Create a Custom Voice Configuration](https://help.salesforce.com/s/articleView?id=service.afcc_sv_create_voice_configuration.htm&release=264.0.0&type=5)**  
    Use a policy container to define calling rules—call origination flow, fallback Caller ID, and region settings—and assign them to users, profiles, or the org. Centralize control over how reps' calls behave, letting different teams get their own dialing identity and regional defaults while ensuring org-wide compliance.
- **[Tailor the In-Queue Experience for Voice Calls](https://help.salesforce.com/s/articleView?id=service.afcc_sv_in_queue_experience.htm&release=264.0.0&type=5)**  
    Turn idle wait time into an in-queue experience by overriding the default org-wide queue music. Play prompts, greetings, and announcements, offer queued or scheduled callbacks, and periodically announce each caller's queue position and estimated wait time to connect to a rep.
- **[Mask Number in Outbound Calls](https://help.salesforce.com/s/articleView?id=service.afcc_sv_mask_number.htm&release=264.0.0&type=5)**  
    Prevent your organization's phone number from being displayed to customers on outbound calls. When you mask the number, call recipients see Private or Anonymous instead of your company's number. Use this to meet privacy regulations and protect the identity of service reps in sensitive roles, such as HR, Legal, or Debt Collections.
- **[Configure Callbacks for Salesforce Voice](https://help.salesforce.com/s/articleView?id=service.afcc_sv_callbacks.htm&release=264.0.0&type=5)**  
    Don’t make your customers wait when no rep is available to take their call. Give them an option to request a callback.
- **[Initiate Automated Outbound Calls from a Flow](https://help.salesforce.com/s/articleView?id=service.afcc_sv_outbound_call.htm&release=264.0.0&type=5)**  
    Reach customers proactively by triggering outbound voice calls directly from a flow. You can trigger appointment reminders, payment notifications, service updates, or AI-led conversations without requiring a rep to place the call manually.
- **[Capture Customer Voice Messages in an Omni-Channel Flow](https://help.salesforce.com/s/articleView?id=service.afcc_sv_capture_customer_voice_messages_in_an_omini_channel_flow.htm&release=264.0.0&type=5)**  
    Allow callers to leave short voice messages when requesting callbacks during off-hours or busy periods. The system records, transcribes, and summarizes the voice message and links it directly to the contact request, giving support representatives the necessary context to conduct informed callback conversations.
- **[Set Up a Post-Call Experience Flow](https://help.salesforce.com/s/articleView?id=service.afcc_sv_set_up_a_post_call_experience_flow.htm&release=264.0.0&type=5)**  
    Automatically run a follow-up flow when the last rep disconnects from a call to collect customer feedback, log call details, offer callbacks, or perform automated background updates.
- **[Route Inbound Calls to the Last Representative](https://help.salesforce.com/s/articleView?id=service.afcc_sv_calls_to_the_last_rep.htm&release=264.0.0&type=5)**  
    Maximize customer service continuity by automatically connecting callers with the specific human representative who most recently handled their case.
- **[Enable Listen In for Agentforce Contact Center Supervisors](https://help.salesforce.com/s/articleView?id=service.afcc_sv_enable_listen_in.htm&release=264.0.0&type=5)**  
    Enable supervisors to listen in to any ongoing call from the Command Center for Service.
- **[Set Up Direct-to-Rep Inbound Voice Channels](https://help.salesforce.com/s/articleView?id=service.set_up_direct_to_rep_inbound_voice_channels.htm&release=264.0.0&type=5)**  
    Route customer calls directly to a designated representative through Direct-to-Rep inbound voice channels. Give callers immediate access to the right rep, creating a faster, more direct customer experience.
- **[Set Up Direct-to-Rep Numbers for Outbound Calls](https://help.salesforce.com/s/articleView?id=service.afcc_sv_dta_outbound_cli.htm&release=264.0.0&type=5)**  
    Assign direct-to-rep phone numbers for outbound caller line identification (CLI), letting reps choose which phone number appears on a customer's caller ID when they make outbound calls.
- **[Route Inbound Voice Calls Directly to an Agentforce Service Agent](https://help.salesforce.com/s/articleView?id=service.afcc_sv_route_inbound_voice_calls_directly_to_an_agentforce_service_agent.htm&release=264.0.0&type=5)**  
    Route customer voice calls directly to an Agentforce Service Agent. Reduce caller connection delay and automatically redirect calls to a reps queue if the bot connection fails. Accelerate issue resolution and maximize operational efficiency by delivering a seamless, high-availability AI experience.
- **[Route Outbound Voice Calls to Agentforce Agent](https://help.salesforce.com/s/articleView?id=service.afcc_sv_route_outbound_voice_calls_to_agentforce_agent.htm&release=264.0.0&type=5)**  
    Initiate automated outbound voice calls and connect customers directly to an Agentforce agent using Initiate Outbound Voice call action. You can automate appointment reminders such as insurance renewals, and service updates by connecting outbound callers directly to an Agentforce agent.
- **[Drop Pre-Recorded Voicemail Messages on Outbound Calls](https://help.salesforce.com/s/articleView?id=service.afcc_sv_drop_pre_recorded_voicemail_messages_on_outbound_calls.htm&release=264.0.0&type=5)**  
    Record and deliver pre-recorded voicemail messages during outbound calls. When a service rep reaches a user's voicemail, they can select a pre-recorded message and move on to the next work item, reducing call handling time and repetitive tasks.