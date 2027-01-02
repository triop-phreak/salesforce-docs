---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6db5b27da0638f9bf31b409f95442affd5fc2766f19e49187548ab080e8d8af7
title: Amazon Connect Flows
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-dev-guide/guides/voice/voice-contact-flows.md
canonical_url: https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-contact-flows.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5bb4db203511ddee1ae28b29236fc96d2a2b48ac9e07673695883cc01d22e49b
products:
  - Service Cloud Voice
---

# Amazon Connect Flows

An Amazon Connect flow depicts a customer’s voice call journey from beginning to end. Configure flows for your contact center to determine how Salesforce handles inbound calls, outbound calls, and call transfers.

Each flow is configured in Amazon Connect using a flow map made up of blocks, beginning with an Entry block and ending with a Transfer to flow or Disconnect block. To learn more about Amazon flows, see the [Amazon Connect Administrator Guide](https://docs.aws.amazon.com/connect/latest/adminguide/what-is-amazon-connect.html).

Salesforce provides several out-of-the box [Sample Voice flows](https://github.com/service-cloud-voice/examples-from-doc/tree/main/ContactFlows) in GitHub you can customize for your Voice environment. For example, the Sample SCV Inbound Flow is used to route incoming voice calls. When a customer calls the contact center, the call triggers the inbound flow starting at the Entry block. The call then traverses the flow, block by block, stopping at each block to determine what happens next. The flow eventually arrives at the Transfer to flow block, which ends this flow and transfers the call to the Omni-Channel Subflow. If errors are encountered at any point in the flow, the call gets routed to the Disconnect block.

A subflow is a flow within a flow. Salesforce offers several out-of-the-box subflows that let you add features to a flow, such as Omni-Channel routing, callbacks, and voicemails. A subflow can’t be used on its own; instead, it must be added to a flow using the **Transfer to flow** block. You can add multiple subflows to a flow by daisy-chaining them together. In fact, some of the sample flows include several subflows daisy-chained together. For example, the Sample SCV Inbound Flow includes the Sample SCV Omni-Channel Subflow, which then transfers out to a series of other subflows ending with the Sample SCV Transcription Subflow with Contact Lens.

Here’s how an inbound call flows through the daisy chain of subflows using the Salesforce-provided "Sample SCV" flows:

1.  A call comes in, which triggers the Sample SCV Inbound Flow.
2.  The call moves through the Sample SCV Inbound Flow, creating a voice call (`VoiceCall`) record and setting the contact attribute for `voiceCallId` before it’s transferred to the Sample SCV Omni-Channel Subflow.
3.  The call moves through the Sample SCV Omni-Channel Subflow, routing and prioritizing the call based on the routing logic of the specified Omni-Channel flow. After this, the call is transferred to the Sample SCV Callback Subflow.
4.  The call moves through the Sample SCV Callback Subflow, giving the caller the option to schedule a callback if the queue is busy. If the caller chooses to schedule a callback, the call is transferred to the Callback queue. If the caller chooses to remain on the line, the call is transferred to the Sample SCV Transcription Subflow with Contact Lens.
5.  The call moves through the Sample SCV Transcription Subflow with Contact Lens, enabling real-time transcription before finally transferring the call to the queue. This ends the entire flow.

The order of the subflow chain matters. For example, for inbound calls, if you place the Omni-Channel Subflow before the Callback Subflow, callback calls will be routed correctly. If you flip the subflows by placing the Callback Subflow before the Omni-Channel Subflow, callback calls will be routed to the basic queue.

For inbound calls, you can’t point a phone number directly to a subflow; instead, point your phone number to the inbound flow. Subflows don’t create a voice call record in Salesforce; they rely on the inbound flow to do that.

**note:** Salesforce Voice with Amazon Connect and Salesforce Voice with Partner Telephony from Amazon Connect don’t support queue transfers for voice calls already in one queue and transferred to another queue using the [Transfer to queue](https://docs.aws.amazon.com/connect/latest/adminguide/transfer-to-queue.html) block in the Amazon Connect flow. In this scenario, the call recording and transcription are available in Amazon Connect but not Salesforce. Alternatively, you can use routing profiles to transfer voice calls to groups of reps to take calls for queues they don't typically handle when certain criteria are met. See [Managing Increases in Call Volumes with Routing Profiles](https://github.com/amazon-connect/amazon-connect-salesforce-scv/blob/master/BestPractices/OverflowRouting.md).

- **[Amazon Connect Flows Best Practices](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-contact-flows-best-practices.md)**


    Follow these best practices to ensure your Amazon Connect flows are configured optimally and correctly. If your environment isn’t set up correctly for voice resiliency, you may experience missing calls.

- **[Sample Flows for Amazon Connect](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-contact-flows-sample-flows.md)**


    Salesforce provides several out-of-the box sample flows for Amazon Connect you can use to create inbound, outbound, and transfer flows for your Salesforce Voice with Amazon Connect and Salesforce Voice with Partner Telephony from Amazon Connect environments.

**See Also**

- [_GitHub:_ Sample Voice Flows](https://github.com/service-cloud-voice/examples-from-doc/tree/main/ContactFlows)
- [Amazon Connect Flow Documentation](https://docs.aws.amazon.com/connect/latest/adminguide/connect-contact-flows.html)
