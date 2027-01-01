---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cf5b94d77868cda57b4d31e121106345eb10edd5f01928fff82eb008d331bdd2
title: Create a Communication Subscription in Marketing Cloud Next
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_consent_comm_sub_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_consent_comm_sub_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6822b2ffea7295f94ddf6ea58c5a814ab6c12ca19e09fd098872350fa2aeebd6
description: Create a communication subscription for each category of marketing content that you send, such as product updates. For each subscription that you create, add marketing channels, such as email, SMS, and RCS. Subscribers must give consent to receive promotional messages from each channel type.
products:
  - Marketing
release: "264"
---
# Create a Communication Subscription in Marketing Cloud Next

Create a communication subscription for each category of marketing content that you send, such as product updates. For each subscription that you create, add marketing channels, such as email, SMS, and RCS. Subscribers must give consent to receive promotional messages from each channel type.

### Required Editions

[View supported editions](https://help.salesforce.com/s/articleView?id=mktg.mktg_editions.htm&release=264.0.0&type=5 "Marketing Cloud Next is available in Growth and Advanced editions, and requires Salesforce Enterprise or Unlimited editions. Some features are limited by edition or purchased add-on. All functionality is available in Lightning Experience only.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d92114e52">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d92114e52 ">To create communication subscriptions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d92114e52 ">
              <p>Marketing Cloud Manager </p>
              <p>OR</p>
              <p style="margin-bottom:0;">Marketing Cloud Admin permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the Consent page, select **Preference Pages and Subscriptions**, and then click **New Subscription**.
2. Enter a name for the subscription, such as Product Updates.
3. Select at least one channel.
4. If you selected SMS or WhatsApp as a channel, select at least one sender code or channel number. For RCS, select at least one RCS agent.
5. Save your work.

After you save, you can import consent data to the communication subscription and send messages to subscribers. You can also add email subscriptions to the email preference page.