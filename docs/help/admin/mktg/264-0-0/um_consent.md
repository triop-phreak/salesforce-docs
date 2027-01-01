---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 54e4be182caac4530426413e7c853e886b04cf60fac43750f999ee5f08b78b3b
title: Unified Messaging Consent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_consent.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_consent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4be52e4fd946956ddf4cce2174aaefaae14893c6326342b7a83dd2eeb76c4653
description: To send messages to your subscribers, you must have their explicit consent. You can’t transfer consent from one Unified Messaging number or channel to another. You can set different required consent levels for each application within a Unified Messaging number or channel. For example, in a unified SMS channel used for both service and marketing, change the consent requirements of your marketing interactions to require an explicit opt-in or double opt-in. You can manage how subscribers provide or withdraw that consent within Unified Messaging.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Unified Messaging Consent

To send messages to your subscribers, you must have their explicit consent. You can’t transfer consent from one Unified Messaging number or channel to another. You can set different required consent levels for each application within a Unified Messaging number or channel. For example, in a unified SMS channel used for both service and marketing, change the consent requirements of your marketing interactions to require an explicit opt-in or double opt-in. You can manage how subscribers provide or withdraw that consent within Unified Messaging.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Lightning Experience</span></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Unfied Messaging for Email and SMS is available in: <span>Salesforce <strong class="uicontrol">Enterprise</strong> and <strong class="uicontrol">Unlimited</strong> Editions for Service Cloud AND Enterprise and Unlimited Editions with Marketing Cloud Next <strong class="uicontrol">Growth</strong> and <strong class="uicontrol">Advanced</strong> Editions</span></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Unified Messaging for WhatsApp is available in: <span><strong class="uicontrol">Enterprise</strong>&nbsp;and&nbsp;<strong class="uicontrol">Unlimited</strong> Editions for Marketing Cloud Engagement <strong class="uicontrol">Growth</strong> and <strong class="uicontrol">Advanced</strong> Editions</span></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not supported in <span>Government Cloud Plus</span></td></tr></tbody></table>

Unified Messaging uses communication subscriptions to manage consent. Each SMS code or WhatsApp channel number is mapped to one or more communication subscriptions. If a recipient opts in to a Unified Messaging channel, they opt in to all of the communication subscriptions mapped to that Unified Messaging channel. If a recipient opts out of a channel, they opt out of all communication subscriptions mapped to that channel. See [Understanding Consent Concepts in Marketing Cloud Next](https://help.salesforce.com/s/articleView?id=mktg.mktg_consent_tools_ref.htm&type=5&language=en_US) and [Considerations for Managing Consent Data](https://help.salesforce.com/s/articleView?id=mktg.mktg_consent_considerations.htm&type=5&language=en_US)

#### See Also

- [Manage SMS Consent](https://help.salesforce.com/s/articleView?id=mktg.um_consent_sms.htm&release=264.0.0&type=5 "We manage consent to the SMS channel in Unified Messaging via communication subscriptions. Each SMS code is mapped to one or more communication subscriptions. When a recipient opts in to an SMS channel, they opt in to the communication subscriptions mapped to the SMS channel and code. If a recipient opts out of an SMS channel, they opt out of all communication subscriptions mapped to that SMS channel and code. Manage SMS consent and keywords for each connected number.")