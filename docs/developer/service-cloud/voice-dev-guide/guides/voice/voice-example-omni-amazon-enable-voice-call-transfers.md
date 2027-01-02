---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3a2475a9c8d25f77d01808d8ffb228fd07ae37f8b98ed1121606608b83ebe776
title: Enable Voice Call Transfers Using Omni-Channel Flows and Amazon Connect
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-dev-guide/guides/voice/voice-example-omni-amazon-enable-voice-call-transfers.md
canonical_url: https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-example-omni-amazon-enable-voice-call-transfers.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 53771ddb19675ff27eb6e3e103eb69cf260c2e9291d3ebd49b40e108b1a16e18
products:
  - Service Cloud Voice
---

# Enable Voice Call Transfers Using Omni-Channel Flows and Amazon Connect

Configure this feature to enable voice call transfers via Salesforce Omni-Channel flows.

This configuration applies to the following telephony models:

- Salesforce Voice with Amazon Connect
- Salesforce Voice with Partner Telephony from Amazon Connect

To enable this feature for Salesforce Voice, go to [Enable Voice Call Transfers Using Omni-Channel Flows](https://developer.salesforce.com/docs/atlas.en-us.voice_pt_developer_guide.meta/voice_pt_developer_guide/voice_pt_omni_enable_voice_call_transfers.htm).

Omni-Channel flows can be used to transfer voice calls through External Routing. Configure this feature to enable voice call transfers using Omni-Channel flows. When this feature is enabled, all active flows of process type "Omni-Channel Flow" that are assigned to the phone channel appear in the Omni-Channel widget for reps to select as transfer destinations.

Configuring the feature includes: 1) creating an Omni-Channel flow in Salesforce to route calls to a rep or queue, 2) creating a Salesforce Voice contact flow in Amazon Connect to transfer and route voice calls, 3) creating an Amazon Connect quick connect of type “queue” to transfer voice calls using the newly created contact flow, and editing the Salesforce contact center details by selecting the quick connect to be used for the Omni-Channel flow transfer.

To enable voice call transfers using Omni-Channel flow and Amazon Connect:

1.  Log in to Salesforce and create an Omni-Channel flow, using the “Voice Calls Routed to Agents and Queues” template as a guide.
2.  Log in to Amazon AWS and create a contact flow in Amazon Connect, using the [Sample SCV Transfer Flow for Omni-Channel Transfers](https://github.com/service-cloud-voice/examples-from-doc/blob/main/ContactFlows/Sample%20SCV%20Transfer%20Flow%20For%20Omni-Channel%20Transfers) contact flow in GitHub as a template. The contact flow generates a transfer voice call and routes the call using the [Execute an Omni-Channel Flow](https://developer.salesforce.com/docs/atlas.en-us.voice_developer_guide.meta/voice_developer_guide/voice_rest_omniflow_execute.htm) REST API.
3.  Log in to Amazon AWS and create an Amazon Connect quick connect with the following settings:

    - **Name**: Enter a unique name for the quick connect. This is the name that you’ll select when you connect the quick connect to your contact center in Salesforce.
    - **Type**: Select **Queue**.
    - **Destination**: Select the destination queue. This can be any queue, such as Amazon Connect’s default BasicQueue.
    - **Contact flow**: Select the name of the contact flow you created.
    - **Description**: Optionally enter a brief description of the quick connect.

4.  Log in to Salesforce and edit the Contact Center Details page in Salesforce by setting the Quick Connect for Omni-Channel Flow Transfers field to the name of the Amazon Connect quick connect you created.

When a rep transfers a voice call to the Omni-Channel flow, Salesforce uses the Amazon Connect `UpdateContactAttributes` action to set a contact attribute as the fully qualified name of the Omni-Channel flow of the parent contact. The call is transferred to the quick connect that’s selected in the “Quick Connect for Omni-Channel Flow Transfers” field of the Contact Center Details page in Salesforce. The contact flow defined in the quick connect creates a voice call like it would with other voice call transfers, and then executes the Omni-Channel flow using the [Execute an Omni-Channel Flow](https://developer.salesforce.com/docs/atlas.en-us.voice_developer_guide.meta/voice_developer_guide/voice_rest_omniflow_execute.htm) API passing the flow name from contact attribute.

**note:** - Make sure the reps and queues are mapped to Amazon Connect ARN. If you don't, the Execute an Omni-Channel Flow request returns an error. Rep and queue mappings are configured in the Contact Center Details page in Salesforce.
- Don't add the newly created quick connect directly to the list of transfer destinations in the Omni-Channel softphone. If you do, transfers to the quick connect will fail.
