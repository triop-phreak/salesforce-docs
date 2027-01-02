---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0aac895222973974bfa3d404959f68c1239bdc1e6042a384471090f8385a9e2c
title: Start Calls
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-pt-dev-guide/guides/voice-pt/voice-pt-start-calls.md
canonical_url: https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-start-calls.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3644de5b01e89a669aba28882cbcc067c9992e8877a62e58d8c72e12c8bedf49
products:
  - Service Cloud Voice
---



# Start Calls

This section provides guidelines related to starting calls.

**important:** This guide is for telephony providers who are creating a solution that integrates Salesforce Voice with their telephony system. If that’s not you, see the [Salesforce Voice with Telephony Providers Implementation Guide](https://developer.salesforce.com/docs/atlas.en-us.voice_developer_guide.meta/voice_developer_guide/voice_intro.htm) or [Salesforce Help](https://help.salesforce.com/articleView?id=service.voice_about.htm&type=5). To update your solution to include Messaging capabilities from Bring Your Own Channel for CCaaS along with Voice, see the [Bring Your Own Channel for CCaaS Developer Guide](https://developer.salesforce.com/docs/service/messaging-byoc-ccaas/guide/add-messaging-to-voice.html).

- **[Accept Inbound Calls in Omni-Channel](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-accept-inbound-calls.md)**


    Now that you’ve added support for inbound calls, open the Voice Call Simulator and click New Inbound Call.

- **[Integrate Incoming Voice Call Creation](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-integrate-incoming-call-creation.md)**


    For inbound calls, when the telephony system receives the incoming call and prepares to route the call to a rep, the telephony system can invoke Salesforce Voice REST APIs to create the essential Voice Call record to represent the conversation.

- **[Record Linking](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-record-linking.md)**


    Use record linking to associate a voice call with other related records.

- **[Queued Callbacks](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-advanced-queued-callbacks.md)**


    When a customer makes an inbound call, the telephony system first creates a voice call and then routes the call to the available rep. If no rep is available and the customer requests a callback, publish a QUEUED_CALLBACK_STARTED event.

- **[Let Reps Control the Callback Experience](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-click-to-dial-callbacks.md)**


    Customize the way reps handle callbacks.

- **[Configure Outbound Dialers](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-advanced-outbound-dialers.md)**


    You can use a preview dialer or a progressive dialer with Salesforce Voice with Partner Telephony.

- **[Enable the Phone Book for Outbound Calls](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-enable-phone-book.md)**


    Enable the phone book so reps can use their speed-dial list to make rep-to-rep and rep-to-queue calls. When the phone book is enabled, a rep can view a list of reps and queues in the Omni-Channel utility and place a call to the destination rep. For rep-to-queue calls, a rep selects the queue from the phone book, which determines which rep to contact.

- **[Set the Voice Call Record Type](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-voice-call-record-type.md)**


    Customize the page layout of a voice call record.

- **[Send Voicemails to Reps](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-voicemail.md)**


    Let customers send your reps voicemails that reps can review along with a transcription.

- **[Hide Call Controls](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-hide-call-controls.md)**


    You can hide many of the call control buttons that appear to the rep in the Omni-Channel widget. These buttons can be hidden or shown for each call. By default, buttons are visible.

- **[Manage Multiparty Calls and Consult Calls](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-multiparty-consult-calls.md)**


    Include up to six participants on a voice call, including the rep and customer. In addition to the six participants, a supervisor can listen in or barge in. While on a call with a customer, a rep can make a separate consult call before merging the calls together or ending the consult call. During the consult call, multiparty call participants are on a type of hold. Telephony partners specify whether to disable hold music so that call group participants can continue their conversation.

- **[Map Telephony Error Codes to Salesforce Outbound Call Errors](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-outbound-error.md)**


    When an outbound call fails, intercept the error in your connector implementation, and map it to a specific Salesforce error constant by populating the error.type field. Return the rejected Promise containing the specific error type to show a descriptive error message to the rep in the Omni-Channel console.

**See Also**

- [Call Scenario Diagrams](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-advanced-call-scenario-diagrams.md)
