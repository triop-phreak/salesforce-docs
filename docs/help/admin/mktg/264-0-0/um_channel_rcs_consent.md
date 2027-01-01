---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6cb30ea6b10a1f7a0a26380353f8c1addd751b4bf144bddb82ae2391250d7ad8
title: Manage RCS Consent in Unified Messaging
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_channel_rcs_consent.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_channel_rcs_consent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 64c4bc3abd7a2632fed7c9c9b1f964df0242c7f631cc019f472251ff243a33fa
description: Unified Messaging manages consent to the RCS channel with communication subscriptions. If a recipient opts out of an RCS channel, they opt out of all communication subscriptions that are mapped to that RCS channel and agent.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Manage RCS Consent in Unified Messaging

Unified Messaging manages consent to the RCS channel with communication subscriptions. If a recipient opts out of an RCS channel, they opt out of all communication subscriptions that are mapped to that RCS channel and agent.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Unified Messaging for RCS is available in: Enterprise and Unlimited Editions for Service Cloud and Marketing Cloud Next Growth and Advanced Editions with RCS add-on.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not supported in Government Cloud Plus</td></tr></tbody></table>

1. In the RCS agent details page, click the **Consent** tab and set the consent opt-in status to **Explicit** or **Double Opt-in**.
2. If you selected **Double Opt-in**, optionally modify the **Double Opt-in Prompt**. Subscribers receive this message to confirm their opt-in before they can receive messages from the selected number.
3. For Consent Keyword Settings, enter the keywords and messages that enable opt-in, opt-out, and help conversations with subscribers.
    
    All languages default to the keywords that you enter here.
4. To include language-specific keywords and messages, click **Add Language-Specific Consent Keywords** and enter the text for other languages.
5. Save your changes.

After you set up consent, you can start creating RCS messages and automate them with flows.

#### See Also

- [_Salesforce Help:_ Understanding Consent Concepts in Marketing Cloud](https://help.salesforce.com/s/articleView?id=mktg.mktg_consent_tools_ref.htm&language=en_US&type=5)
- [_Salesforce Help:_ Create a Communication Subscription in Marketing Cloud Next](https://help.salesforce.com/s/articleView?id=mktg.mktg_consent_comm_sub_create.htm&type=5&language=en_US)
- [Sample SMS Message and Related Information for Unified Messaging](https://help.salesforce.com/s/articleView?id=mktg.um_channel_sms_samples.htm&release=264.0.0&type=5 "Use this information to create your opt-in, opt-out, and help messages for your SMS campaigns. All keywords are case-insensitive.")
- [_Salesforce Help:_ Create and Manage an RCS Message](https://help.salesforce.com/s/articleView?id=mktg.mktg_content_rcs_create.htm&type=5&language=en_US)