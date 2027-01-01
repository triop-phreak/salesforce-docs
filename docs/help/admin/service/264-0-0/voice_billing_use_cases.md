---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c2b831e24b19b1a0b18f55176ed39dcd7a938864cee999d822854b42ac5ea787
title: Billing Examples and Use Cases
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/voice_billing_use_cases.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.voice_billing_use_cases.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1b4edfbcf7fbf0ae04b17c1b2fa2e01b42751510bd5a95517895a9174779e38b
description: To better understand your org’s billing, it’s important to know the difference between Salesforce Voice minutes and telephony minutes, which are tracked and billed separately. Salesforce Voice minutes are prepaid entitlements that cover the core voice infrastructure, including transcription, data streaming, and so on. Telephony minutes are pay-as-you-go charges billed monthly by AWS for the actual connection to the telephony network. Most calls simultaneously consume both types of minutes. However, there are exceptions. For example, if a call is transferred and is no longer handled by Salesforce Voice, it stops consuming Salesforce Voice minutes but continues to consume telephony minutes.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Billing Examples and Use Cases

To better understand your org’s billing, it’s important to know the difference between Salesforce Voice minutes and telephony minutes, which are tracked and billed separately. Salesforce Voice minutes are prepaid entitlements that cover the core voice infrastructure, including transcription, data streaming, and so on. Telephony minutes are pay-as-you-go charges billed monthly by AWS for the actual connection to the telephony network. Most calls simultaneously consume both types of minutes. However, there are exceptions. For example, if a call is transferred and is no longer handled by Salesforce Voice, it stops consuming Salesforce Voice minutes but continues to consume telephony minutes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the user interfaces, editions, and add-ons that support Voice solutions by Salesforce.">View supported editions</a>.</td></tr></tbody></table>

## How Minutes Are Calculated?

AWS determines the rounding rules for both types of minutes. Salesforce deducts Salesforce Voice minutes based on this rounding, and telephony charges are passed through directly from AWS.

- Salesforce Voice minutes: The Salesforce Voice minutes are rounded up to the next 10 second increment. For example, if a call duration is 10 minutes and 3 seconds, it is rounded to 10 minutes and 10 seconds.
- Telephony minutes: The telephony minutes are rounded up to the next minute. For example, if a call duration is 10 minutes and 3 seconds, it is rounded to 11 minutes.
- IVR Utterances: If your Interactive Voice Response (IVR) flow uses speech recognition where a caller provides vocal inputs, each spoken input is called an utterance. There is a separate line item on your invoice specifically for utterance usage. For more information on billing for IVR utterances, see [How Does Billing Work?](https://help.salesforce.com/s/articleView?id=service.voice_amazon_how_billing_works.htm&type=5&language=en_US).

Most calls simultaneously consume both types of minutes. However, there are exceptions. For example, if a call is transferred and is no longer handled by Salesforce Voice, it stops consuming Salesforce Voice minutes but continues to consume telephony minutes.

Consider these scenarios to understand how Salesforce Voice minutes and telephony minutes are accrued across different types of call interactions.

## Standard Inbound Call with IVR and Queue Time

In this scenario, a customer calls your contact center, interacts with an Interactive Voice Response (IVR) menu, and waits in a queue before reaching a rep.

Duration: 2 minutes in IVR + 3 minutes in queue + 5 minutes talking to a rep = 10 minutes

Minutes consumed for this scenario are:

- Salesforce Voice minutes: 10 minutes are deducted from your Salesforce prepaid balance.
- Telephony minutes: 10 minutes are charged on your monthly AWS invoice.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_note.png)

Note The billing begins as soon as the call is connected to the Amazon Connect instance, regardless of whether a rep has answered.

## Abandoned Calls

This scenario covers calls that do not result in a conversation with a live rep.

Duration: A customer calls after hours, listens to a 1-minute automated message, and ends the call.

Minutes consumed for this scenario are:

- Salesforce Voice minutes: 1 minute is deducted from your balance.
- Telephony minutes: 1 minute is charged on your AWS invoice.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_note.png)

Note Any time spent interacting with a Contact Flow (IVR) consumes both Salesforce Voice minutes and telephony minutes.

## Internal Transfers and Consultations

When a rep transfers a call or consults with another rep, additional segments of the call are created.

Duration: Rep A speaks to a customer for 5 minutes, then consults with rep B for 5 minutes while the customer is on hold.

Minutes consumed for this scenario are:

- Salesforce Voice minutes: You are charged for the total duration the Connect instance is active for the session.
- Telephony minutes: You are billed for each active segment of the call. In this case, the inbound call segment from the customer and the outbound call segment to Rep B are both active during the consultation

Call transfers and consultations can result in telephony usage that exceeds the total actual duration of the call because multiple lines are active at once.

## Outbound Calls

In this scenario, a rep calls a customer directly from the Omni-Channel utility.

Duration: A 5 minute outbound call to a mobile number.

Minutes consumed for this scenario are:

- Salesforce Voice minutes: 5 minutes deducted from your Salesforce balance.
- Telephony minutes: 5 minutes billed at the AWS Outbound rate (rates vary by destination country).

## Callbacks

A customer requests a callback, but no reps are available for 10 minutes. A rep then becomes available but goes offline, sending the callback back to the queue for 5 minutes. Finally, the next available rep accepts the callback request and speaks to the customer in a 10 minute callback (outbound call).

Duration: A 2 minute inbound call from a customer and 10 minute outbound call for a callback.

Minutes consumed for this scenario are:

- Salesforce Voice minutes: 12 minutes are deducted from your Salesforce prepaid balance. During the 15 total minutes while the callback is waiting to be assigned to a rep, no Salesforce Voice minutes are charged. Salesforce Voice minutes accrue with an active call.
- Telephony minutes: 12 minutes are charged on your monthly AWS invoice. During the 15 total minutes while the callback is waiting to be assigned to a rep, no telephony minutes are charged. Telephony Minutes accrue with an active call.

## Voicemail

When an inbound call comes in, no reps are available. After 5 minutes in the IVR system, the customer accepts an option to leave a voicemail. The customer leaves a 1-minute voicemail message and hangs up.

Duration: A 6 minute inbound call.

Minutes consumed for this scenario are:

- Salesforce Voice minutes: 6
- Telephony minutes: 6