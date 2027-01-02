---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bef5b79000f2cca9286a5896ecb75122c196aa575611ad71458af0253b80e3ae
title: Examples of Common Use Cases
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-dev-guide/guides/voice/voice-examples.md
canonical_url: https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-examples.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6a8735660b34fffbed55af6852a2ecb02d89b41f812f9577bf308f685315cfd0
products:
  - Service Cloud Voice
---

# Examples of Common Use Cases

Salesforce and Amazon Web Services provide examples to help you get started using Salesforce Voice. These examples illustrate how to implement common use cases such as SMS transfers, linking calls to cases, and voicemail setup. The examples are foundational, so you can build upon them to support your company’s business processes.

Your business processes might be a bit different than those reflected in the examples. In many cases, you can modify an example to achieve your desired result. For instance, an example that shows how to automatically link a call record to a case record can be modified to link to a lead record or other type of record.

Each example indicates the ease of implementation and estimated time to implement. They assume a familiarity with basic Salesforce admin skills.

Amazon Connect’s solutions team also offers implementation examples for Salesforce Voice. These examples demonstrate how to complete tasks like letting customers leave voicemails for reps. We’ve introduced a selection of them in [Examples from Amazon Connect](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-connect-examples.md). For a full list, see the [Amazon Connect Campground for Voice in GitHub](https://github.com/amazon-connect/amazon-connect-salesforce-scv). Salesforce does not maintain the examples provided by Amazon Connect.

- **[Pass Data from the Interactive Voice Response (IVR) System](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-example-interactive-voice-response.md)**


    This example explains how to pass data from the Interactive Voice Response (IVR) system in Amazon Connect to your Salesforce org.

- **[Set Up Call Transcription](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-example-set-up-transcription.md)**


    To convert call conversations to text, set up real-time call transcription. The transcripts appear in the voice call record in real time and after the call. Salesforce Voice supports transcription from Amazon Transcribe and Contact Lens, and both services are available with Amazon Connect.

- **[Link New or Existing Case to Voice Call Record](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-example-link-case-to-record.md)**


    This example shows how to take a caller’s inputs into the interactive voice response (IVR) system, pass them to Salesforce, and use them to create or link to Salesforce records. The example walks you through linking a case to a Voice Call record, but you can modify it to link to other Salesforce records, such as accounts and leads.

- **[Give Customers the Option to Transfer to SMS in the Interactive Voice Response (IVR)](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-example-sms-transfer-ivr.md)**


    This example builds on the methods created in the “Link New or Existing Case to Voice Call Record” recipe by adding another IVR option to switch to SMS. When a customer selects the SMS option, a Voice Call record is created and a flow sends an automated outbound SMS message.

- **[Enable the Option to Request a Callback](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-example-queued-callback.md)**


    This example shows how to set up a rep-first callback in your inbound contact flow. The contact flow defines the interactive voice response (IVR) and prompts the customer to leave a phone number for a callback.

- **[Contact Record Sync with Amazon Connect](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-ctr-sync.md)**


    By default, contact record (previously called contact trace record or CTR) data is automatically stored in Voice Call records, allowing your Amazon Connect instance to stay in sync with Salesforce.

- **[Enable Voice Call Transfers Using Omni-Channel Flows and Amazon Connect](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-example-omni-amazon-enable-voice-call-transfers.md)**


    Configure this feature to enable voice call transfers via Salesforce Omni-Channel flows.

- **[Refresh a Sandbox](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-example-sandbox-refresh.md)**


    Refreshing a sandbox updates its metadata from the source org.

- **[Enable Voicemail Support](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-example-voicemail.md)**


    Configure voicemail support to route voicemail recordings and transcriptions to reps. Reps can play back the recordings and transcriptions routed to them at any time.

- **[Set the Voice Call Record Type](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-example-voice-call-record-type.md)**


    Configure an Amazon Connect flow to automatically set the record type for a voice call record.

- **[Disable Call Recording](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-example-disable-recording.md)**


    Configure an Amazon Connect flow to disable recording for a voice call.

- **[Enable the Voice Extension Page in Lightning App Builder](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-example-voice-extension-flexipage.md)**


    Configure this feature to let administrators add custom voice controls to their Omni-Channel softphones using the Voice Extension FlexiPage in the Lightning App Builder.

- **[Examples from Amazon Connect](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-connect-examples.md)**


    Review Salesforce Voice with Amazon Connect and Salesforce Voice with Partner Telephony from Amazon Connect implementation examples created by Amazon Connect’s solutions team. The examples cover scenarios such as voicemail setup and external line routing for reps.
