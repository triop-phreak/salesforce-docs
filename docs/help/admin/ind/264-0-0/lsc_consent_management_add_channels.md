---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b93935fe5fe5fda18d02fa3746bf2c7c5ecbe41fc98ac446232602464ab59d26
title: Add a Channel to a Subscription
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_consent_management_add_channels.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_consent_management_add_channels.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 32862029d0863b60e6b1586aaaf310bcb19a30c7b7d44b7b6111e7f2b1dc8bba
description: Define the channel types, such as email, SMS, or direct mail, that a healthcare professional can select as their primary mode of communication.
products:
  - Life Sciences
release: "264"
---
# Add a Channel to a Subscription

Define the channel types, such as email, SMS, or direct mail, that a healthcare professional can select as their primary mode of communication.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d110744e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d110744e66 ">To add a channel to a subscription:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d110744e66 ">Life Sciences Commercial Admin</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Communication Subscription Channel Types**.
2. Click **New**, and enter a name.
3. Select the subscription that you want to associate a channel to.
4. Select the engagement channel type.
    
    If channel isn’t listed, see [Create an Engagement Channel Type](https://help.salesforce.com/s/articleView?id=ind.lsc_consent_management_add_new_channel_type.htm&release=264.0.0&type=5 "Create an engagement channel type record to define the different communication methods. Adding new channel types makes these options available on the Consent page.").
5. Save your changes.

For the **Contact Point Social** object, configure the **Social Platform Provider** field picklist values for every social media platform you plan to support. Required. Used to create a contact point social (CPS) value for consent.

If the subscription has no **Active Engagement Channels**, the subscription doesn't appear on the consent page.