---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9de40246c8497758e65417c8e58e7b252dddcb2aef71c8e69072550a6b492dab
title: Ensure Compliance with Consent Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_admin_setup_consent.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_setup_consent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8bcea9a23acbcba2b1efde5c4de37af96be82c5837a952766d8c1084d157fdc1
description: Marketing Cloud Next can help you stay in compliance with regulatory bodies and provide your customers with their preferred experience. These tools help you organize contact details, communication subscriptions, and preference forms.
products:
  - Marketing
release: "264"
---
# Ensure Compliance with Consent Settings

Marketing Cloud Next can help you stay in compliance with regulatory bodies and provide your customers with their preferred experience. These tools help you organize contact details, communication subscriptions, and preference forms.

### Required Editions

[View supported editions](https://help.salesforce.com/s/articleView?id=mktg.mktg_editions.htm&release=264.0.0&type=5 "Marketing Cloud Next is available in Growth and Advanced editions, and requires Salesforce Enterprise or Unlimited editions. Some features are limited by edition or purchased add-on. All functionality is available in Lightning Experience only.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d89495e49">User permissions needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User permissions needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d89495e49 ">To manage settings in Salesforce Setup:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d89495e49 ">
              <p>View Setup and Configuration </p>
              <p>OR</p>
              <p>System Administrator
                profile</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Marketing Cloud Admin permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User permissions needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d89495e49 ">To manage consent:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d89495e49 ">
              <p>Marketing Cloud Admin </p>
              <p>OR</p>
              <p style="margin-bottom:0;">Marketing Cloud Manager permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

A default Marketing communication subscription is available. To organize consent records by channel or content types, create at least one communication subscription.

If you manage consent in another platform, you can disable consent checks in Marketing Cloud Next, but you must affirm responsibility for any compliance-related issues that arise.

1. Verify your physical address.
    
    This physical address is the primary address that’s used in other parts of Salesforce. If you edit it, those changes appear in other locations.
    
    1. From Setup, in the Quick Find box, enter Company, and then select **Company Information**.
    2. Review or edit the address field.
2. Set consent validation preferences for email.
    1. From Setup, in the Quick Find box, enter Channels, and then select **Email**.
    2. Review the consent validation settings for promotional and transactional email messages.
3. To use custom communication subscriptions for your marketing channels, see [Create a Communication Subscription](https://help.salesforce.com/s/articleView?id=mktg.mktg_consent_comm_sub_create.htm&release=264.0.0&type=5 "Create a communication subscription for each category of marketing content that you send, such as product updates. For each subscription that you create, add marketing channels, such as email, SMS, and RCS. Subscribers must give consent to receive promotional messages from each channel type.").
4. To create a consent import, see [Import Consent Data](https://help.salesforce.com/s/articleView?id=mktg.mktg_consent_import_create.htm&release=264.0.0&type=5 "If you collect consent data outside of Marketing Cloud Next, import it as a CSV. Each import corresponds to a single marketing channel, communication subscription, and consent status.").
5. To customize the banner that asks page visitors for consent to track web activity, see [Activity Tracking](https://help.salesforce.com/s/articleView?id=mktg.mktg_consent_tracking_parent.htm&release=264.0.0&type=5 "Track visitor activities and engagement across your marketing landing pages and external sites. Use the data to create more targeted segments and inform your marketing strategy.").

By default, the email preference page includes the default marketing communication subscription. See [Preference Pages in Marketing Cloud Next](https://help.salesforce.com/s/articleView?id=mktg.mktg_consent_preference_pages_parent.htm&release=264.0.0&type=5 "A preference page is a web page where your customers opt in or out of marketing messages. You control the look and feel of each page, decide which subscriptions appear, and add or remove subscriptions as needed. Marketing Cloud Next includes a customizable email preference page, and you can create custom pages for any marketing channel. Each page is personalized for the recipient and retains their contact point and subscription preferences.").