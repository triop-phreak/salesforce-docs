---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 219e5c1535edbb3d3f4f1f316a5703e3011a83e6bf1959cfa4fc400f63ab5bf8
title: Customize the Rep Experience
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/voice_agent_experience_customize.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.voice_agent_experience_customize.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2c0506b617c2779bfc277eac7ae0a21602cead2c89ef0eae306892be2b6ad1a9
description: Give contact center reps the information they need to help customers on the phone.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Customize the Rep Experience

Give contact center reps the information they need to help customers on the phone.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the user interfaces, editions, and add-ons that support Voice solutions by Salesforce.">View supported editions</a>.</td></tr></tbody></table>

- **[Create the Voice Call Record Page](https://help.salesforce.com/s/articleView?id=service.voice_setup_create_vc_page.htm&release=264.0.0&type=5)**  
    The Voice Call record page shows the rep information about the call. Add Salesforce Voice (formerly Service Cloud Voice) components to the page so reps can easily access Voice features such as the softphone call features, related records, call recording, and call transcription.
- **[Set Up the Service Console App for Salesforce Voice](https://help.salesforce.com/s/articleView?id=service.voice_setup_org_config.htm&release=264.0.0&type=5)**  
    Configure your console app to give reps the tools to help customers using Salesforce Voice with Telephony Providers (formerly Service Cloud Voice). Add the Voice softphone in the Omni-Channel utility so reps can make and receive calls. Give reps access to Voice Call records so they can review past calls. To prompt reps to link a call with a contact, set up channel-object linking. To give reps time for wrap-up tasks, configure After Conversation Work and add the component to the page layout. Add the Voice Call related list to a Lightning record page so reps can easily see related calls.
- **[Set Up an App with Standard Navigation and Salesforce Voice](https://help.salesforce.com/s/articleView?id=service.voice_setup_standard_app.htm&release=264.0.0&type=5)**  
    To help reps make and receive calls without the complexity of a console app, add Salesforce Voice with Telephony Providers to an app with standard navigation. This setup is appropriate for reps who primarily work with one record at a time and don't need multiple tabs or subtabs in their workspace. To add Voice, create a Lightning app that includes the Voice Call object and the Omni-Channel widget.
- **[Configure the Phone Book for Outbound Calls](https://help.salesforce.com/s/articleView?id=service.voice_phone_book.htm&release=264.0.0&type=5)**  
    Let reps work off speed dial lists and make rep-to-rep or rep-to-queues calls without a Direct Inward Dialing (DID) number through the phone book in the Omni-Channel utility.
- **[Mask Customer Phone Numbers](https://help.salesforce.com/s/articleView?id=service.voice_mask_customer_phone_numbers.htm&release=264.0.0&type=5)**  
    Protect sensitive data by redacting inbound and outbound phone numbers from Omni-Channel views, call recordings, and transcripts.
- **[Respect Rep Capacity for Voice Calls](https://help.salesforce.com/s/articleView?id=service.voice_respect_agent_capacity.htm&release=264.0.0&type=5)**  
    Let reps work across multiple channels with voice call routing that respects the current rep capacity as set by Omni-Channel. Prevent a rep from receiving a call until they have the capacity to handle it. If a rep's used primary capacity is greater than 0%, incoming calls are automatically declined so that the rep can focus on delivering excellent customer service. If your reps are helping customers on a chat, the incoming call is routed to the next available rep. With Respect Rep Capacity, a rep’s used primary capacity must be 0% to be assigned a call.
- **[Sync Rep Presence Statuses Automatically](https://help.salesforce.com/s/articleView?id=service.voice_pt_setup_sync_agent_presence_statuses.htm&release=264.0.0&type=5)**  
    Let your contact centers automatically sync reps’ Omni-Channel presence statuses to indicate their availability to receive work. Reduce human error by turning on the Presence Status Sync setting on your contact centers to detect and restore out-of-sync statuses automatically. If your contact center supports custom mappings between routable presence statuses to non-routable presence statuses or vice versa, don’t select this button or your custom mappings won’t work.
- **[Monitor and Sync Rep Status](https://help.salesforce.com/s/articleView?id=service.voice_monitor_sync_status.htm&release=264.0.0&type=5)**  
    To provide reps real-time visibility into their status in their telephony or CCaaS provider’s system, make sure the Connection Status utility is added to your app and then add a Provider Status section to the Connection Status utility. To address rare inconsistencies between Omni-Channel and provider status, reps can manually sync their Omni-Channel status to Amazon Connect.
- **[Map Your Presence Statuses to Amazon Connect](https://help.salesforce.com/s/articleView?id=service.voice_map_presence_status.htm&release=264.0.0&type=5)**  
    Keep your reps’ busy statuses in sync across Amazon Connect and Omni-Channel and report on your reps’ Omni-Channel break statuses from Amazon Connect. Mapped presence statuses are automatically synced with Amazon Connect for any Omni-Channel presence status change.
- **[Grant Reps Access to View Rep Statuses When Transferring Calls](https://help.salesforce.com/s/articleView?id=service.view_agent_statuses.htm&release=264.0.0&type=5)**  
    To transfer a call efficiently in Omni-Channel, a rep needs to see which reps are available. By default, only reps with View All Data, like Contact Center admins, can see other reps' statuses. To grant all reps visibility, set the sharing setting for the User Presence to Public Read Only.
- **[Resolve Common Status Conflicts](https://help.salesforce.com/s/articleView?id=service.voice_resolve_common_status_conflicts.htm&release=264.0.0&type=5)**  
    To prevent Amazon Connect from erroneously marking reps as available while Omni-Channel is still processing agent work records, set the Amazon Connect status to sfdc\_pending during the processing time. For example, if a rep receives a call but the customer hangs up before the rep can accept it, the Amazon Connect status is marked as sfdc\_pending.
- **[Customize Call Controls and Voice Extensions](https://help.salesforce.com/s/articleView?id=service.voice_pt_setup_extensions.htm&release=264.0.0&type=5)**  
    Build user interfaces and rep actions in the Omni-Channel utility for your unique business needs. Developers can add Lightning Web Components, Lightning components, and Visualforce pages to a softphone extension that opens like a drawer when reps click **More**.
- **[Let Reps Pause and Resume Voice Call Recordings](https://help.salesforce.com/s/articleView?id=service.voice_pt_setup_control_call_recording.htm&release=264.0.0&type=5)**  
    Some organizations automatically record calls for training and quality purposes. Your customers and your company might prefer not to record certain information for privacy and legal compliance reasons. Honor your customer’s privacy and protect your company when a call is recorded by allowing reps to pause the recording when sensitive information is exchanged. Reps can resume the recording when it’s appropriate.
- **[Set Up Desk Phones for Your Contact Center](https://help.salesforce.com/s/articleView?id=service.voice_setup_desk_phone.htm&release=264.0.0&type=5)**  
    You can set up desk phones or headphones in your telephony system so that your reps can use them to answer and make calls.
- **[Set Up Voice Call Audio for Virtual Desktop Users](https://help.salesforce.com/s/articleView?id=service.voice_remote_media_setup.htm&release=264.0.0&type=5)**  
    To let virtual desktop users communicate in voice calls, enable the Remote Media for Virtual Desktop app permission, assign it to users with a permission set, and create a local media URL for your virtual desktop users. For Citrix implementations, enable the Access Virtual Desktop Infrastructure for Voice Calls through Citrix app permission and assign it to users with a permission set.
- **[Configure Caller ID](https://help.salesforce.com/s/articleView?id=service.voice_setup_identify_callers.htm&release=264.0.0&type=5)**  
    Make it easier for your reps to identify callers. When a customer dials in, use the caller phone number to create an End User record so that reps always know who’s calling, even for abandoned or missed calls. You can create or reuse the same End User record regardless of which number the caller dialed.
- **[Prevent Reps from Receiving Calls Until SSO Is Complete](https://help.salesforce.com/s/articleView?id=service.voice_connector_readiness.htm&release=264.0.0&type=5)**  
    When reps log into Omni-Channel to take or make calls, Salesforce Voice with Telephony Providers uses single sign-on (SSO) to connect them to a partner telephony or CCaaS system. It can take a few seconds to complete SSO. To prevent Omni-Channel from assigning calls to a rep before SSO finishes, turn on Voice Connector Readiness Check. When turned on, Omni-Channel waits for the telephony connector to report readiness before allowing reps to accept inbound work or to make a call.
- **[Customize Automatic Task Creation](https://help.salesforce.com/s/articleView?id=service.voice_customize_automatic_task_creation.htm&release=264.0.0&type=5)**  
    Prevent the Sales Engagement automatic task creation feature from generating tasks from Voice calls.
- **[Organize Voice Call Information into Separate Workspace Tabs](https://help.salesforce.com/s/articleView?id=service.voice_organize_voice_call_records_in_workspace_tabs.htm&release=264.0.0&type=5)**  
    To keep call information separate and organized when reps begin calls from the console, open voice call records in unique workspace tabs rather than subtabs of related workspace tabs.
- **[Set Up Voice ID](https://help.salesforce.com/s/articleView?id=service.voice_id_setup.htm&release=264.0.0&type=5)**  
    Stop asking endless security questions to authenticate your customers over the phone. Instead, use Voice ID powered by Amazon Connect. Using a caller’s voice biometrics, Voice ID verifies the identity of the caller and detects fraud risk. An individual’s unique voice properties make it difficult to spoof.
- **[Let Reps Test Their Workstations with Connection Status Utility](https://help.salesforce.com/s/articleView?id=service.voice_pt_setup_status_utility.htm&release=264.0.0&type=5)**  
    To help reps check whether their workspace is ready for Salesforce Voice with Telephony Providers (formerly Service Cloud Voice), add the Connection Status utility to console apps or Voice extensions. Add the optional Provider Status section so reps can monitor their telephony or CCaaS provider status and manually sync it for rare status mismatch issues.

#### See Also

- [Add More Call Context with Screen Pop](https://help.salesforce.com/s/articleView?id=service.omnichannel_add_screen_pop_action.htm&type=5&language=en_US)