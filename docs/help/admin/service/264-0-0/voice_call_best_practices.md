---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6c3e187eb29102b0a3e3198ec6de19f4f804f917aee7bced58ba086f35e9f48c
title: Best Practices for Salesforce Voice
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/voice_call_best_practices.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.voice_call_best_practices.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f31606186c8704ce7707e3eb4577c97cdc80e39a6ae15296c6b86d5e7fd904ca
description: To ensure your contact center runs optimally and correctly, review these best practices for Salesforce Voice with Telephony Providers (formerly Service Cloud Voice).
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Best Practices for Salesforce Voice

To ensure your contact center runs optimally and correctly, review these best practices for Salesforce Voice with Telephony Providers (formerly Service Cloud Voice).

### Required Editions

This article applies to:

- Salesforce Voice with Amazon Connect
- Salesforce Voice with Partner Telephony
- Salesforce Voice with Partner Telephony from Amazon Connect

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the user interfaces, editions, and add-ons that support Voice solutions by Salesforce.">View supported editions</a>.</td></tr></tbody></table>

## Factors Affecting Call Price

Call pricing can vary based on several factors, including your telephony provider and service structure. To accurately forecast costs and avoid unexpected charges, consider the factors affecting the call price.

- Per-minute charges
    - Inbound and outbound calls have different per-minute rates. Outbound calls, especially international ones, typically cost more.
    - Inbound calls to toll-free numbers have a higher per-minute charge because the business bears the cost.
    - The per-minute charge varies depending on the type of outbound connection such as landline or mobile connection.
- Regional pricing
    - Call pricing is different for domestic and international calls. Domestic call prices are cheaper than the international call prices. International call prices, especially to certain regions, can be higher.
- Taxes and regulatory fees
    - Call pricing is also affected by regional taxes. Some regions can have telecommunication taxes, universal service fund fees, or regulatory surcharges that increase the overall call price.
    - Additional charges related to compliance with emergency services regulations can apply. For example, E911 increases the call price.
- Surcharges for specific call types
    - Outbound calls to premium rate numbers such as 1-900 numbers, have a higher call price.
    - The call price is different for local and national calls. Depending on the country, local call prices can be lower than national call prices.

Before committing to a Salesforce Voice license or a telephony partner, review the provider’s pricing policies, especially for any non standard usage you anticipate.

## Inbound, Outbound, and Transfer Calls

Review these considerations when working with inbound, outbound, and transfer calls.

- If an agent misses a call, their status automatically changes to offline. To prevent your agents from going offline when they miss a call, set the Update Status on Push Timeout option to Busy in the presence configuration settings. See [Presence Configuration Settings](https://help.salesforce.com/s/articleView?id=service.service_presence_configuration_settings.htm&type=5&language=en_US).
- If a call transfer fails and Amazon Connect is the telephony provider, check the agent whisper contact flow. For example, if the agent whisper flow tries to play an unsupported audio file type for a prompt or takes too long, the call transfer can fail.
- If you allow users to use a virtual desktop to log in to Salesforce Voice to handle calls, but your inbound and outbound calls aren’t working as expected, check your setup.
    - If the virtual desktop user doesn’t have the local media page open, voice calls don’t connect even if the agents accept them. The calls are marked as missed and the agent’s status is set to Offline or Busy. An agent can make an outbound call, but the audio can’t connect and the customer doesn’t receive the call.
    - If the virtual desktop user has the local media page open, you can’t mute calls made from a virtual desktop.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_tip.png)

Tip Assign the Remote Media for Virtual Desktop user permission only to agents who use virtual desktop to log in to Salesforce.

See [Set Up Voice Call Audio for Virtual Desktop Users](https://help.salesforce.com/s/articleView?id=service.voice_remote_media_setup.htm&release=264.0.0&type=5 "To let virtual desktop users communicate in voice calls, enable the Remote Media for Virtual Desktop app permission, assign it to users with a permission set, and create a local media URL for your virtual desktop users. For Citrix implementations, enable the Access Virtual Desktop Infrastructure for Voice Calls through Citrix app permission and assign it to users with a permission set.").

## Voice Resiliency

Voice resiliency ensures that the telephony system stays operational when the number of conversations is over the limit or when certain background services are affected. During this period, certain features and functionalities can be impacted.

- If your contact center is set up with Amazon Connect and you've customized the Sample Amazon Connect flows, see the [Amazon Connect Flows Best Practices](https://developer.salesforce.com/docs/atlas.en-us.voice_developer_guide.meta/voice_developer_guide/voice_contact_flows_best_practices.htm) page for steps on how to ensure your flows are set up to support voice resiliency.
- If your contact center is set up with another partner telephony, see the [Add Support for Voice Resiliency](https://developer.salesforce.com/docs/atlas.en-us.voice_pt_developer_guide.meta/voice_pt_developer_guide/voice_pt_voice_resiliency.htm) page for steps on how to ensure your environment is set to support voice resiliency.

See the [Voice Resiliency for Salesforce Voice](https://help.salesforce.com/s/articleView?language=en_US&id=000395549&type=1) knowledge article for more information about voice resiliency.

## Call Recording

For training purposes, to ensure compliance, and to collaborate on customer issues, agents can listen to and comment on call recordings. By default, agents in a partner telephony contact center can listen to call recordings. For Amazon Connect contact centers, you have to enable this feature for agents. You can also enable non-agent users to listen to call recordings.

To enable Salesforce and contact center users to listen to call recordings in the Call Audio Player, ensure that they have access to the recordings. If they don't have access, the Call Recording Player in the Service Console doesn’t appear. See [Voice Call Recordings](https://help.salesforce.com/s/articleView?id=service.voice_call_recordings.htm&release=264.0.0&type=5 "To be trained, ensure compliance, and collaborate on customer issues, reps and others can listen to and comment on call recordings. Ensure the right users can listen to, pause, and resume the call recordings.").

## After Conversation Work

Review these considerations when working with after conversation work (ACW).

- The After Conversation Work component is available only when the call is connected.
- Service channel settings override the presence configuration settings for after conversation work.
- You can modify reports on AgentWork to show AfterConversationActualTime, AcwExtensionCount, and AcwExtensionDuration.

## Agent Flag and Whisper

Before attempting to raise a flag or send a whisper message to a supervisor, the agent must be online in the Omni-Channel widget. If the agent is offline, flag raises and whisper messages don’t work.

## Phone Number Format

Don’t use ambiguous or invalid phone number formats when you dial phone numbers or link phone numbers from inbound calls. Ambiguous or invalid phone number formats can prevent Salesforce from locating records, such as contact records that are associated with the phone number.

For Salesforce Voice with Partner Telephony, ask your telephony provider which phone number formats they support.

For an Amazon Connect contact center, use country codes when dialing phone numbers or linking phone numbers from inbound calls. If an E.164 country code isn’t provided, Salesforce appends the country code specified in the call center settings. The lack of a country code can prevent Salesforce from locating records, such as contact records that are associated with the phone number.

## Add Callers and Transfer Calls

If Amazon Connect is your telephony provider and contacts are missing when you try to add a caller, open Amazon Connect. Then verify that the contacts are added to the Quick Connect and that the Quick Connects are added to the queue.

See [Add Callers or Transfer Calls](https://help.salesforce.com/s/articleView?id=service.voice_agents_transfer_calls.htm&release=264.0.0&type=5 "Add callers to a call, or transfer calls to another rep, queue, Omni flow, or phone number so customers are connected to the right person who can help. To have a multiparty call, add another caller to the call and merge the calls. To transfer a call to another rep, add a caller to the call, merge the calls, and then leave the call. If your Salesforce Voice with Partner Telephony setup supports it, add multiple participants to a multiparty call and make a consult call.") and _Amazon Documentation_: [Create Quick Connects](https://docs.aws.amazon.com/connect/latest/adminguide/quick-connects.html).

## Command Center for Service

If the Assign Agents button under the Queues Backlog tab of Command Center for Service is missing, verify that you performed these steps.

- Under Supervisor Settings, verify that **Queues and skills** is selected. See [Enable Supervisors to Change Agent Queues](https://help.salesforce.com/s/articleView?id=service.omnichannel_supervisor_change_queues_skills.htm&type=5&language=en_US).
- Assign the Salesforce Voice Contact Center Supervisor permission set to all supervisors. System admins don’t need to be assigned this permission set. They can use the Assign Agents button in Command Center for Service to change queue membership for Voice and nonvoice agents without any additional permissions.
- Assign each supervisor to a supervisor configuration. You can use supervisor configurations to reduce the number of agents that a supervisor oversees.

## Sandboxes

- If Voice is set up in a sandbox, only do a partial copy sandbox refresh. If you do a full refresh, you have to set up Voice again. See [Refresh Your Sandbox](https://help.salesforce.com/s/articleView?id=platform.data_sandbox_refresh.htm&type=5&language=en_US).
- When Salesforce Voice and Conversation Insights are turned on in a production org, copying the production org to a sandbox turns off Conversation Insights. It also breaks the flow of data to the Salesforce Voice CRM Analytics app. To restore the data flow, turn on Conversation Insights in the sandbox.

## Voice Call Automation

Don’t modify the OwnerId field on VoiceCall records through custom automation during the call routing lifecycle. Modifying this field through custom automation, such as record-triggered flows or Apex triggers, during an active call routing operation can cause call routing failures.

During the call routing lifecycle, Salesforce Voice manages the Owner field (OwnerId) on VoiceCall records to coordinate call assignment and access permissions. Ownership is transferred when a rep accepts the call, not when the call is first offered. Although customer automation can edit the Owner field on orgs with Salesforce Voice enabled, modifying it during active call routing creates conflicts with the platform's internal logic.

Other fields that the platform uses during call routing, such as User (UserId), Vendor Call Key (VendorCallKey), Call Type (CallType), and Call Center (CallCenterId), are protected at the platform level and can’t be modified by customer automation.

If your reps experience intermittent call routing failures, especially on rerouted calls where the first rep didn't answer, check for:

- Record-triggered flows on VoiceCall: From Setup, in the Quick Find box, enter Flows, and filter for flows that trigger on the VoiceCall object. Look for any that modify the Owner field.
- Apex triggers on VoiceCall: Check for before update triggers that modify the OwnerId field.

If you find automation that modifies the Owner or OwnerId field, modify it to stop overriding the Owner field.