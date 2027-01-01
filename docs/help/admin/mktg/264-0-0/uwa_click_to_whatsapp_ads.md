---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 34967a366652c9d6db5eef4feb3101a1161e53d6945b7d93afed9fa1eef9d83d
title: Capture Data from Click to WhatsApp Ads
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/uwa_click_to_whatsapp_ads.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.uwa_click_to_whatsapp_ads.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4229befc2d70453e3fddb4158d14c00c23f4bf0c1107dd09b730748df9458a45
description: Track which Meta ads start your WhatsApp conversations, link those conversations to known customers, and send the resulting conversion events back to Meta. When a customer clicks a Click to WhatsApp Ad (CTWA) on Facebook or Instagram and starts a WhatsApp conversation with your business, Salesforce automatically captures the ad's referral data, including the unique click ID, and stores it in Data Cloud.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Capture Data from Click to WhatsApp Ads

Track which Meta ads start your WhatsApp conversations, link those conversations to known customers, and send the resulting conversion events back to Meta. When a customer clicks a Click to WhatsApp Ad (CTWA) on Facebook or Instagram and starts a WhatsApp conversation with your business, Salesforce automatically captures the ad's referral data, including the unique click ID, and stores it in Data Cloud.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Lightning Experience</strong></td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: </p>
              <ul>
                <li><strong>Enterprise</strong> and <strong>Unlimited</strong> Editions for Service Cloud</li>

                <li><strong>Growth</strong> or <strong>Advanced</strong> Editions Marketing Cloud Next</li>

                <li><strong>Pro+</strong>, <strong>Corporate+</strong>, and <strong>Enterprise+</strong> Editions for Marketing
                  Cloud Engagement</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Turn On Ad Click Capture

You don't need to configure anything in Salesforce to start capturing referral data. Capture starts automatically for any WhatsApp Business number that's connected to Salesforce via the Unified Conversation Platform and selected as the destination of a Click to WhatsApp Ad campaign.

## Find the Click ID for a Conversation

Salesforce stores the captured referral data on the Message Engagement DMO in Data Cloud. To find the click ID for a specific WhatsApp conversation, query the Message Engagement DMO and filter by the inbound message that started the conversation.

These fields are added to the Message Engagement DMO:

Referral Fields on the Message Engagement DMO  
| Field Label | Description |
| --- | --- |
| Referral Click ID | The unique click ID (`ctwa_clid`) that identifies the specific ad click. Use this ID when you send conversion signals back to Meta through the Conversions API. |
| Referral Source Type | The type of source that the customer clicked, such as an ad. |
| Referral Source ID | The ID of the source ad or post that originated the click. |

## Define Your Conversion Events

Salesforce captures the click ID. Your business defines what counts as a conversion. Examples include:

- A purchase that follows a WhatsApp conversation
- A form that's filled out or an appointment that's booked
- Any downstream business event that's tied to the WhatsApp interaction

After you define your conversion events, update the related DMOs in Data Cloud to record these outcomes so that you can activate them back to Meta.

## Send Conversions Back to Meta with the Conversions API

After you capture your conversion events in Data Cloud, use Activation Targets (a native integration with the Meta Conversions API) to send the events back to Meta. Sending conversion signals back to Meta helps Meta's algorithm identify which clicks drive real outcomes, which improves audience targeting and ad performance.

For more information, see [Connect to and Activate Data with Meta Conversions API.](https://help.salesforce.com/s/articleView?id=003960741&type=1&language=en_US)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-unified_messaging-264-0-0-production-enus/b99c6e61-18ca-4a1a-bfc5-4998557cc782/images/icon_note.png)

Note

The referral block is present only on the first inbound message of a conversation that starts from a Click to WhatsApp Ad campaign. Subsequent messages in the same conversation don't repeat the referral data.

Meta's referral payload is the source of truth for click attribution. If Meta doesn't include a referral block on a message, Salesforce can't attribute the conversation to an ad.