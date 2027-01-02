---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ee35e60c13919f3d0aa8768ca9b8c58c84e4783bc74c93bd2a4b1c0c7bb50c39
title: Recent Changes to the Salesforce Voice with Partner Telephony Developer Guide
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-pt-dev-guide/guides/voice-pt/voice-pt-changes-to-guide.md
canonical_url: https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-changes-to-guide.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5a731d77c0a72ada6656d1fe42c3dd28ada7d055858a6bf9433bb96c7b29e2a9
products:
  - Service Cloud Voice
---

# Recent Changes to the Salesforce Voice with Partner Telephony Developer Guide

This section describes recent changes that have been made to this guide.

## Updates for Summer ’26

-   Breaking Change: Demo connector storage architecture changed from browser localStorage to server-side storage with REST APIs. See [Use the Demo Connector](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-demo-connector.md) for migration steps, new storage architecture details, and debugging methods.
-   Updated [Salesforce Voice with Partner Telephony Troubleshooting](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-troubleshooting.md) with REST API debugging methods for demo connector version Summer ’26 and later.
-   Rebranded the Service Cloud Voice for Partner Telephony Developer Guide as the Salesforce Voice with Partner Telephony Developer Guide to align with the recent product name change.
-   Updated guidance to create an external client app instead of a connected app in these articles: [Create Developer Hub and Namespace Orgs](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-hub-namespace-orgs.md), [Set Up Salesforce Voice with Partner Telephony in Your Org](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-setup-svc-org.md), and [Set Up Single Sign-On](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-sso.md).

## Updates for Spring ’26

-   Added End a Consult Call During an Ongoing Multiparty Call section for [Manage Multiparty Calls and Consult Calls](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-multiparty-consult-calls.md).
-   Added [Unified Routing for Desk Phone](https://developer.salesforce.com/docs/atlas.en-us.voice_pt_developer_guide.meta/voice_pt_developer_guide/voice_pt_unifiedrouting_deskphone.htm).
-   Added [Map Telephony Error Codes to Salesforce Outbound Call Errors](https://developer.salesforce.com/docs/atlas.en-us.voice_pt_developer_guide.meta/voice_pt_developer_guide/voice_pt_outbound_error.htm).
-   Added multiparty calls and consult calls diagrams to [Call Scenario Diagrams](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-advanced-call-scenario-diagrams.md).
-   Updated [Develop a Telephony System Login Page](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-telephony-login-page.md) for the current file and field location to specify a login URL.

## Updates for Winter ’26

-   Added [Configure Multiple Connector URLs](https://developer.salesforce.com/docs/atlas.en-us.voice_pt_developer_guide.meta/voice_pt_developer_guide/voice_pt_multiurl.htm) to add multiple connector URLs and the corresponding login URLs in the managed package.
-   Updated [Service Cloud Voice for Partner Telephony Apex Reference](https://developer.salesforce.com/docs/atlas.en-us.voice_pt_developer_guide.meta/voice_pt_developer_guide/voice_pt_apex_reference.htm) to include the new `service_cloud_voice.VendorConfigProvider` Apex interface.
-   Updated content for [Manage Multiparty Calls and Consult Calls](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-multiparty-consult-calls.md), including prerequisites, limitations and considerations, Add Participants section, and Merge a Consult Call and a Multiparty Call section.
-   Updated references to Contact Trace Record (CTR) to be Contact Record, to reflect more current terminology for telephony partners.
-   Clarified support for [custom demo connector](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-demo-connector.md) development.

## Updates for Summer ’25

-   Updated [Unified Routing (Beta)](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-unified-routing.md) because unified routing now supports outbound calls, skills-based routing, and call transfers.
-   Added [Manage Multiparty Calls and Consult Calls](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-multiparty-consult-calls.md).

## Updates for Spring ’25

-   Moved the Service Cloud Contact Center Connector API reference to a standalone reference guide and removed Contact Center from the title. Access the [Service Cloud Connector API Reference](https://developer.salesforce.com/docs/service/service-connector-api/overview) in its new location.
-   Added [Disable Call Actions](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-disable-calls.md), and related field updates for VoiceCapabilitiesResult, CallInfo, and publishEvent.
-   Added [Headset Support](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-enable-headset.md) which allows reps to control call handling actions using headset, and related field updates for VoiceCapabilitiesResult.
-   Updated [Desk Phone Support](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-advanced-desk-phone-support.md) which allows reps to use a desk phone even if microphone settings are disabled in the browser. With this change, we store the `selectedPhoneType` value and for this release, the `param.selectedPhone` field of the `AgentConfigResult` object will be reset to default value due to this change. Added SetAgentConfigResult object.
-   Added [Unified Routing (Beta)](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-unified-routing.md) so that Salesforce handles the routing of the inbound voice calls in the voice channels.

## Updates for Winter ’25

-   Updated the event type and error type (`eventType`) values in various code samples and pages of the Connector API Reference to reflect backend changes. For example, changed VOICE.CALL_CONNECTED to VOICE_EVENT_TYPE.CALL_CONNECTED and changed LOGIN_REQUIRED to SHARED_ERROR_TYPE.LOGIN_REQUIRED.
-   Added the `customIcon` field in the Conversation Channel Definition record in [Create a Salesforce DX Project](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-sfdx-project.md). This new field helps admins identify the contact center partner during setup.
-   Added the `getContacts` method to the Connector API Reference under the Common API Methods section. The `getContacts` method returns a new `ContactsResult` object.
-   Reorganized capabilities into shared and voice categories, resulting in these changes:

    -   Removed support for the `CapabilitiesResult` object in the Connector API Reference. Use the `SharedCapabilitiesResult` object or `VoiceCapabilitiesResult` object instead.
    -   Removed support for the `getCapabilities` method in the Connector API Reference. Use the `getSharedCapabilities` method or `getVoiceCapabilities` method instead.

## Updates for Summer ’24

-   Added instructions for how to [Let Reps Control the Callback Experience](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-click-to-dial-callbacks.md).

## Updates for Spring ’24

-   Moved the `ConversationVendorInfo` topic to the [Object Reference for the Salesforce Platform Guide](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_conversationvendorinfo.htm).
-   Updated the Connector API Reference with the following changes: separated the Connector API Methods into a Common API Methods section and a Voice API Methods section; and updated the event type (`eventType`) values in various code samples and pages to reflect backend changes, for example, changed CALL_CONNECTED to VOICE.CALL_CONNECTED.
-   Added the `getTelephonyConnector` method to the Connector API Reference. The `getTelephonyConnector` method returns an object of the TelephonyConnector class.
-   Added the `onAgentWork` method to the Connector API Reference. The `onAgentWork` method sends non-Voice related AgentWork events to the partner contact center
-   Added the `AgentWork` object to the Connector API Reference. The `AgentWork` object stores information about an AgentWork record.

## Updates for Winter ’24

-   Added the ability to [Set the Voice Call Record Type](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-voice-call-record-type.md) to determine the page layout of a voice call record.
-   Added a `disconnectReason` parameter to the [Update a Voice Call Record](https://developer.salesforce.com/docs/atlas.en-us.voice_developer_guide.meta/voice_developer_guide/voice_rest_voicecalls_create.htm) Telephony Integration API to pass in the reason why a voice call was disconnected.
-   Added the ability to [Send Real-Time Conversation Events](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-voicecalls-realtime-conversation.md) generated from intelligence sources to the rep console. Also added Apex classes and interfaces to the [Apex Reference](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-apex-reference.md) section to support real-time signals.

## Updates for Summer ’23

-   Added the [Create Transcripts in Bulk](https://developer.salesforce.com/docs/atlas.en-us.voice_developer_guide.meta/voice_developer_guide/voice_rest_voicecalls_transcript_bulk.htm) Telephony Integration API to support bulk transcriptions in real time.
-   Added steps on how to [Customize Error Messages](https://developer.salesforce.com/docs/atlas.en-us.voice_pt_developer_guide.meta/voice_pt_developer_guide/voice_pt_custom_messages.htm). Also added the [CustomError](https://developer.salesforce.com/docs/atlas.en-us.voice_pt_developer_guide.meta/voice_pt_developer_guide/voice_pt_connector_objects_customerror.htm) Connector API object to support the feature.
-   Added steps on how to [Enable Agent-to-Agent Calls](https://developer.salesforce.com/docs/atlas.en-us.voice_pt_developer_guide.meta/voice_pt_developer_guide/voice_pt_enable_agent_to_agent_calls.htm). Also added the `hasPhoneBook` parameter to the [CapabilitiesResult](https://developer.salesforce.com/docs/atlas.en-us.voice_pt_developer_guide.meta/voice_pt_developer_guide/voice_pt_connector_objects_capabilitiesresult.htm) Connector API object.
-   Added the [Service Cloud Voice Lightning Web Component Toolkit API Telephony Actions](https://developer.salesforce.com/docs/atlas.en-us.voice_developer_guide.meta/voice_developer_guide/voice_lc_toolkit_lwc_telephony_actions.htm) page to support LWC telephony actions.
-   Added the `addParticipant`, `endCall`, `merge`, `sendDigits`, and `swap` Toolkit API telephony actions to automate softphone call control events. The actions are supported for both [Lightning Web Component](https://developer.salesforce.com/docs/atlas.en-us.voice_developer_guide.meta/voice_developer_guide/voice_lc_toolkit_lwc_telephony_actions.htm) and [Aura](https://developer.salesforce.com/docs/atlas.en-us.voice_developer_guide.meta/voice_developer_guide/voice_lc_toolkit_aura_telephony_actions.htm) components.
-   Updated the [Create a Voice Call Record](https://developer.salesforce.com/docs/atlas.en-us.voice_developer_guide.meta/voice_developer_guide/voice_rest_voicecalls_create.htm) Telephony Integration API to state that `callAttributes` now supports call transfers and callbacks.

## Updates for Spring ’23

-   Added more guidelines regarding call transcription: [Transcribe Calls in Real Time](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-transcribe-calls.md).
-   Added [Hide Call Controls](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-hide-call-controls.md) and the associated new show methods in CallInfo.
-   Added `UpdateOrgDomainProvider` to the list of supported Apex interfaces. Implement this interface to get notified of My Domain changes in your org, which require updates to Service Cloud Voice. See [Salesforce Voice with Partner Telephony Apex Reference](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-apex-reference.md).
-   Added steps on how to [Configure Estimated Wait Times for Queues](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-estimated-wait-times.md) and associated fields to the CallInfo, CapabilitiesResult, and Contact objects.
-   Added steps on how to [Enable the Voice Extension Page in Lightning App Builder](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-voice-extension-flexipage.md). Also introduced a VoiceExtension metadata type to support the Voice Extension FlexiPage.
-   Added [Associate Partner Telephony Users and Groups with Queues](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-users-groups-queues.md).

## Updates for Winter ’23

-   This guide has been reorganized so that it’s easier to find information.
-   Updated information in the [Outbound Dialers](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-advanced-outbound-dialers.md) section about how to use a preview dialer. Related updates:

    -   Added the `startPreviewCall` method to the [Toolkit API Lightning component](https://developer.salesforce.com/docs/atlas.en-us.voice_developer_guide.meta/voice_developer_guide/voice_lc_toolkit_aura_telephony_actions.htm).
    -   Added the `CallOrigin` field to the [VoiceCall object](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_voicecall.htm) (in the Object Reference Guide).
-   New topic: [Send Voicemails to Reps](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-voicemail.md). Related updates:

    -   Added a `callOrigin` parameter to [Create a Voice Call Record](https://developer.salesforce.com/docs/atlas.en-us.voice_developer_guide.meta/voice_developer_guide/voice_rest_voicecalls_create.htm) Telephony Integration API.
    -   Added a `callOrigin` parameter to [Update a Voice Call Record](https://developer.salesforce.com/docs/atlas.en-us.voice_developer_guide.meta/voice_developer_guide/voice_rest_voicecalls_update.htm) Telephony Integration API.
-   New topic: [Transfer Calls to a Queue](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-transfer-queue.md). Related updates:

    -   Added a `queue` parameter to [Create a Voice Call Record](https://developer.salesforce.com/docs/atlas.en-us.voice_developer_guide.meta/voice_developer_guide/voice_rest_voicecalls_create.htm) Telephony Integration API.
-   New topic: [Change Status While on a Call](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-pending-status-change.md).

## Updates for Summer ’22

New topics:

-   [Perform a Blind Transfer](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-blind-transfer.md)
-   [Use Click-to-Dial for Transfers](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-click-to-dial-transfer.md)
-   [Customize the Destination List for Call Transfers in Omni-Channel](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-omni-customize-transfer-destination.md)
-   [Enable Voice Call Transfers via Salesforce Omni-Channel Flows](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-omni-enable-voice-call-transfers.md)
-   Connector & Supervisor API

    -   CapabilitiesResult—Moved existing capabilities from AgentConfigResult to this new object. Added capabilities for new features (supervisor barge in, blind transfer, transfer to Omni-Channel flow, filter by transfer category).
    -   getCapabilities
    -   supervisorBargeIn
    -   SupervisedCallInfo
    -   [hasTransferToOmniFlow](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-omni-enable-voice-call-transfers.md)

Changes to existing topics:

-   [Quick Start Partner Telephony Package](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-quick-start-package.md). Added the ServiceCloudVoice component, which is automatically enabled when the quick-start-partner-telephony package is installed.
-   [Supervisor Listen In or Barge In](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-advanced-supervisor-listen-in.md)—Added info about Supervisor Barge In and changed all references from AgentConfigResult to the new CapabilitiesResult.
-   [Troubleshooting](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-troubleshooting.md)—Added info about the possible causes when the Omni-Channel widget doesn't show AgentWork.
-   Connector & Supervisor API

    -   AgentConfigResult—Moved some of the params to CapabilitiesResult.
    -   getPhoneContacts—Added a mention to contact types (not just contacts).
    -   PhoneContactsResults—Added a parameter for contact types.
    -   publishEvent—Added new events for Supervisor Barge In.
    -   SupervisorEvents—Added new events for Supervisor Barge In.

## Updates for Spring ’22

New topics:

-   [Add Contact Center Channels to Enable Routing](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-automated-phone-list.md)
-   [Add a Partner Settings UI to Omni-Channel](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-partner-settings-ui.md)
-   [Two-Way Rep Status Syncing](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-agent-status-syncing.md)
-   [Automated Key Provisioning](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-advanced-key-provisioning.md)
-   [Supervisor Listen In](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-advanced-supervisor-listen-in.md)
-   [Outbound Dialers](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-advanced-outbound-dialers.md)
-   [Line-Specific Controls](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-advanced-line-specific-controls.md)
-   Supervisor API
-   Universal Call Recording Playback in [Call Recordings](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-record-calls.md)

Changes to existing topics:

-   [Apex Reference](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-apex-reference.md)—Added KeyProvider and PhoneNumberProvider.
-   ConversationVendorInfo—Added keyProvisioningSupported, partnerPhoneNumberSupported, and universalCallRecordingAccessSupported.
-   Connector API

    -   publishEvent—Added supervisor events.
    -   AgentStatusInfo—New class.
    -   CallInfo—New class.
-   [Troubleshooting](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-troubleshooting.md)—Added a Download Connector Logs section.

