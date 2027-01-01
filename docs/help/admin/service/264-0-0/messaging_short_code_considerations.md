---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 19c594475a3ed443f3019e2c7480b422bfeb01381c183213da0c704690e678c2
title: Considerations for Short Codes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/messaging_short_code_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.messaging_short_code_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0fb92203badfd74fdd1c0604681a20f9b4d57490bd4e677ec7fe8f77fe0e3174
description: When you use short codes, your business is required to follow carrier compliance requirements, industry standards, and applicable laws. Short codes are only supported in the US and Canada.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Considerations for Short Codes

When you use short codes, your business is required to follow carrier compliance requirements, industry standards, and applicable laws. Short codes are only supported in the US and Canada. 

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.messaging_editions.htm&amp;type=5&amp;language=en_US" target="_blank">View supported editions.</a></td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <a name="messaging_short_code_considerations__d1101e672"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="messaging_short_code_considerations__d1101e672" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
            <strong>This article applies to:</strong>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Enhanced SMS channels</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/crossmark.png" alt="X icon"></span>
            <strong>This article doesn’t apply to:</strong>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Enhanced In-App Chat, Enhanced Web Chat v1, Enhanced Web Chat v2, Enhanced
            WhatsApp, Enhanced Facebook Messenger, Enhanced Apple Messages for Business, Enhanced
            LINE, and Bring Your Own Channel</td>

        </tr>
      </tbody>
    </table>

## What are Short Codes?

Short codes are 5- or 6-digit phone numbers. Unlike long code phone numbers, short codes have few limits on throughput, volume, or inbound-to-outbound ratios. That's why we recommend them for high-volume use cases, like recurring messages and alerts.

You can use short codes for single-message and recurring-message programs. We currently support only service use cases—not marketing promotions.

Your company's automated responses can be a maximum of 160 characters.

For more information about using short codes in the US, see the [CTIA Short Code Monitoring Handbook](https://www.wmcglobal.com/storage/us_resources/ctia-short-code-monitoring-handbook-current-Short-Code-Monitoring-Handbook-v1.7.pdf).

## How are Short Code Messages Routed?

Short code channels use the same Omni-Channel routing as your other channels. If a customer responds to a business-initiated outbound message, their message is routed to the service rep who started the conversation. Otherwise, inbound messages are added to the queue or skill and assigned to an available rep. To learn more about Omni-Channel routing, see [Omni-Channel for Administrators](https://help.salesforce.com/articleView?id=service_presence_intro.htm&language=en_US).

## Opting in to Messages

Customers must opt in to receiving messages before your business can start sending them. For example, customers can:

- Enter their phone number in an online form
- Sign up at a point-of-sale location
- Send a text to your short code number

This type of opt-in is called explicit opt-in. When a customer sends a text to your short code, we send them your opt-in prompt. You can customize this text, along with your other short code responses, by navigating to **Setup** | **Messaging Settings** | **Edit** | **Opt-In Confirmation**.

Your opt-in prompt must contain certain details. Here's an example:

To subscribe to \[Campaign Name\] \[Description\] Alerts, reply YES. Reply HELP for help. Reply STOP to cancel at any time. Msg&data rates may apply.

When they respond with an opt-in keyword, we mark the Messaging User object as explicitly opted in and send them a confirmation text. You can customize this response for every language you support.

Here's an example:

You’re now subscribed to \[Campaign Name\] \[Description\] Alerts. Reply HELP for help. Reply STOP to cancel at any time. Call \[toll-free number\] for support. Msg&data rates may apply.

Optionally, you can require customers to verify that they want to receive texts from your businesses. This extra step is called double opt-in. You can add this requirement for your short code channel by navigating to **Setup** | **Messaging Settings** | **Edit** | **Required Double Opt-In**. Write your double opt-in keywords and a double opt-in prompt. You can customize this response for every language you support.

Here's an example:

To confirm your subscription to \[Campaign Name\] \[Description\] Alerts, reply START. Reply HELP for help. Reply STOP to cancel at any time. Msg&data rates may apply.

## Opting Out of Messages

To stay compliant, you must allow Messaging users to opt-out of receiving text messages from your short code. Messaging users can opt out by texting the keywords STOP, STOPALL, CANCEL, END, QUIT, REVOKE, OPT OUT, and UNSUBSCRIBE to your short code. They can also opt out during a Messaging session by communicating that intention to a service rep, who can manually opt them out.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_note.png)

Note REVOKE and OPT OUT keywords are active even though they aren't visible in the UI for short code channels.

When a Messaging user texts an opt-out keyword, the Messaging channel must opt out the user and respond with a compliant opt-out confirmation text. You can customize this response for every language you support.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_tip.png)

Tip We suggest keeping your opt-out confirmation text short. Here's an example:

You are unsubscribed from \[Campaign Name\] \[Description\] Alerts. No more messages will be sent. Reply HELP for help or call (toll free number).

Anyone who texts an opt-out keyword to your short code receives this response, even if they aren't subscribed to your messages.

## Requesting Help

You're required to send a compliant response when a Messaging user texts a help keyword to your short code. You can customize the response text by navigating to **Setup** | **Messaging Settings** | **Edit** | **Help Response**. You can customize this response for every language you support.

Your help response must contain certain details. Here's an example:

\[Campaign Name\] \[Description\] Alerts: Help at \[source of help\] or \[toll free number\]. Msg&data rates may apply. \[Message frequency\]. Text STOP to cancel.

Anyone who texts a help keyword to your short code receives this response, even if they aren't subscribed to your messages.

To stay compliant, your help response must contain these details:

- Campaign name—The name of your company or organization
- Description—A single word or phrase to define the alerts, such as “Account Alerts”
- Help sources—You must provide a toll-free phone number or a support email address, in addition to any other forms of help
- Disclaimer—Msg&data rates may apply.
- Message frequency—Must be specific, but can be any interval, such as “1 message per day,” “2 messages per month,” or “1 message per transaction.” "Message frequency varies" is also acceptable.

## Using Custom Responses

Use custom keywords and responses to account for country-specific regulations, or to share other information specific to your company. You can customize your keywords and responses by navigating to **Setup** | **Messaging Settings** | **Edit** | **Custom Responses**. You can also customize this response for every language you support.

## Using Short Codes in Canada

Because Canada has two official languages—English and French—short code keywords and automated responses must account for both languages. Canada has five mandatory keywords for short codes: HELP, INFO, AIDE, STOP, and ARRET. When a customer texts one of these keywords to your short code, they must receive an automated response. These responses must be sent in the same language as the corresponding keyword—for example, STOP returns an English response and ARRET returns a French response.

## Service Rep Experience

- If a service rep opens the messaging session in multiple console tabs (for example, opening it directly and then opening it through the Messaging End User record), several known issues occur:
    - Normally, after a service rep transfers a messaging session, their AgentWork record closes and a new AgentWork record is opened for the receiving service rep. In a two-tab scenario, the AgentWork record for the service rep who transferred the session remains open in the second tab. As a result, that service rep’s stats aren’t accurate.
    - The messaging inactivity timer fails for this messaging session.

## Convert Code to Channel and Activate Channel

After the status of your SMS code request changes to Ready or Completed, [convert the SMS code to SMS channel](https://help.salesforce.com/s/articleView?id=service.messaging_sms_codes_to_channels.htm&release=264.0.0&type=5 "You can convert your approved SMS codes to SMS channels in bulk or individually without raising a support ticket with Salesforce.") and [activate the channel](https://help.salesforce.com/s/articleView?id=service.messaging_activate_deactivate.htm&release=264.0.0&type=5 "Several types of enhanced Messaging channels in Service Cloud include the option to activate, deactivate, or refresh the channel. These options give you more control over when a channel goes live. Review tips for activating a channel, deactivating a channel, and refreshing a channel’s connection to an external messaging app such as WhatsApp.")

#### See Also

- [Messaging Limits and Considerations](https://help.salesforce.com/s/articleView?id=service.livemessage_limitations.htm&release=264.0.0&type=5 "Before you get started with Messaging, review key limits and considerations.")
- [Test Your SMS Channel](https://help.salesforce.com/s/articleView?id=service.messaging_test_sms.htm&release=264.0.0&type=5 "Test your new short code or long code Messaging channel to ensure that it’s working the way you expect. Using a sandbox is optional, but a good idea.")