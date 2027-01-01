---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f6a4a0cace18d27745aa93957e527795a53c4d0e4ddae88fb385455ea229d5e6
title: Model Your Contact Data for Omnichannel Journeys
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_omni_model.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_omni_model.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 203834fb00804b9bb1a41b9f2627e5c32aefa3de1b89e700d791daf737b769a3
description: This solution kit is designed for customers who have implemented single-channel contacts in Marketing Cloud Engagement. Customers who have implemented single-channel contacts in Marketing Cloud Engagement must follow this solution kit to execute omnichannel journeys. Determine whether you’ve implemented omnichannel or single-channel Contacts.
products:
  - Data 360
release: "264"
---
# Model Your Contact Data for Omnichannel Journeys

This solution kit is designed for customers who have implemented single-channel contacts in Marketing Cloud Engagement. Customers who have implemented single-channel contacts in Marketing Cloud Engagement must follow this solution kit to execute omnichannel journeys. Determine whether you’ve implemented omnichannel or single-channel Contacts.

## Omnichannel Contacts

If your Contacts are already configured as Omni-Channel contacts, congrats! Your Marketing Cloud Engagement SubscriberKeys can natively execute each channel within an Omni-Channel journey. In the context of this solution kit, Omni-Channel contacts have a shared SubscriberKey that you can use across all three channels.

In this scenario, the person John Smith is represented by the single SubscriberKey John.Smith in Marketing Cloud. The SubscriberKey has an associated address stored in Marketing Cloud Engagement for each channel: email, SMS, and MobilePush.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="3" style="text-align:center;vertical-align:top;" id="d33109e49">
              <p>Marketing Cloud Engagement Contact
                System</p>
              <p style="margin-bottom:0;">SubscriberKey: John.Smith</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Marketing Cloud Engagement Contact SystemSubscriberKey: John.Smith" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d33109e49 ">
              <strong>Email Channel Contact</strong>
            </td>

            <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d33109e49 ">
              <strong>SMS Channel Contact</strong>
            </td>

            <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d33109e49 ">
              <strong>MobilePush Channel Contact</strong>
            </td>

          </tr>
          <tr class="">
            <td data-label="Marketing Cloud Engagement Contact SystemSubscriberKey: John.Smith" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d33109e49 ">EmailAddress</td>

            <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d33109e49 ">PhoneNumber</td>

            <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d33109e49 ">DeviceID</td>

          </tr>
          <tr class="">
            <td data-label="Marketing Cloud Engagement Contact SystemSubscriberKey: John.Smith" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d33109e49 ">john.smith@example.com</td>

            <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d33109e49 ">555-123-1234</td>

            <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d33109e49 ">bac87c7c-3d40-472f-8dd6-d5cb0bc9f40c</td>

          </tr>
        </tbody>
      </table>

If you’ve implemented Marketing Cloud Engagement in this way, you could use Data 360 to activate a single channel for an Individual without using Identity Resolution and successfully deliver messages to email, SMS, and MobilePush channels. Because the contact is already unified in Marketing Cloud Engagement, the SubscriberKey is shared by all channels. Journey Builder can use the SubscriberKey value John.Smith to look up the default send addresses stored in Marketing Cloud Engagement for each channel and deliver messages to them.

## Single-Channel Contacts

Customers commonly implement Marketing Cloud Engagement using single-channel contacts. Each SubscriberKey has an address for one or two channels but not all three channels.

In the context of this solution kit, single-channel contacts have a unique SubscriberKey for each of the three channels.

This example illustrates a series of separate single-channel contacts within Marketing Cloud Engagement. In this scenario, the person John Smith is represented by three different SubscriberKeys in Marketing Cloud Engagement: John.Smith.Email, John.Smith.SMS, and John.Smith.MobilePush. In this case, the SubscriberKeys can’t execute each channel within an Omni-Channel journey.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="3" style="text-align:center;vertical-align:top;" id="d33109e136">Marketing Cloud Engagement Contact
              System</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Marketing Cloud Engagement Contact System" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d33109e136 ">
              <strong>SubscriberKey: John.Smith.Email</strong>
            </td>

            <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d33109e136 ">
              <strong>SubscriberKey: JohnSmith.SMS</strong>
            </td>

            <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d33109e136 ">
              <strong>SubscriberKey: John.Smith.MobilePush</strong>
            </td>

          </tr>
          <tr class="">
            <td data-label="Marketing Cloud Engagement Contact System" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d33109e136 ">
              <strong>Email Channel Contact</strong>
            </td>

            <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d33109e136 ">
              <strong>SMS Channel Contact</strong>
            </td>

            <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d33109e136 ">
              <strong>MobilePush Channel Contact</strong>
            </td>

          </tr>
          <tr class="">
            <td data-label="Marketing Cloud Engagement Contact System" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d33109e136 ">EmailAddress</td>

            <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d33109e136 ">PhoneNumber</td>

            <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d33109e136 ">DeviceID</td>

          </tr>
          <tr class="">
            <td data-label="Marketing Cloud Engagement Contact System" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d33109e136 ">john.smith@example.com</td>

            <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d33109e136 ">555-123-1234</td>

            <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d33109e136 ">bac87c7c-3d40-472f-8dd6-d5cb0bc9f40c</td>

          </tr>
        </tbody>
      </table>

For example, because the customer has separate SubscriberKey values for each channel, Journey Builder can use only the SubscriberKey value John.Smith.Email to retrieve and send to the default send address stored in the Marketing Cloud Engagement email channel. In this instance, SubscriberKey John.Smith.Email sends to email john.smith@example.com. However, this same SubscriberKey can’t send to SMS contact 555-123-1234 or MobilePush SubscriberKeybac87c7c-3d40-472f-8dd6-d5cb0bc9f40c.

If you’re using single-channel contacts, follow this solution kit to use Data 360 to build a Unified Individual that represents a single person consisting of separate Individuals with different contact points. You can then use Data 360 to orchestrate an Omni-Channel journey in Marketing Cloud Engagement.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note It’s common for customers to implement Marketing Cloud Engagement so that the person is represented by two different contacts. One contact supports two channels, for example, SubscriberKey John.Smith.1 is used by email and MobilePush. The other contact supports a third channel, for example, SubscriberKey John.Smith.2 is used by SMS. We recommend following this solution kit to learn how to relate these two separate contacts within Data 360.