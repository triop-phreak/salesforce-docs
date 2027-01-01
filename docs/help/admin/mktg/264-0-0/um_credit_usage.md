---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a34078182d38b482a0008ba9925c9f877f166214810e384f8ddb8e4f93a3715f
title: Billing Considerations for Unified Messaging
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_credit_usage.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_credit_usage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 758bb867f897bd6702917be7b74a55a46847e6c05161c2cfb2b031996aa61c04
description: When you send a message, Unified Messaging uses both messaging services and Data 360 services. In addition to Salesforce Message Credits, these activities also consume Data 360 credits.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Billing Considerations for Unified Messaging

When you send a message, Unified Messaging uses both messaging services and Data 360 services. In addition to Salesforce Message Credits, these activities also consume Data 360 credits.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Lightning Experience</span></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Unified Messaging for email, SMS, and RCS is available in: Salesforce Enterprise and Unlimited Editions for Service Cloud and Enterprise and Unlimited Editions for Marketing Cloud Next Growth and Advanced Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Unified Messaging for WhatsApp is available in: <span><strong class="uicontrol">Enterprise</strong>&nbsp;and&nbsp;<strong class="uicontrol">Unlimited</strong> Editions for Marketing Cloud Engagement <strong class="uicontrol">Growth</strong> and <strong class="uicontrol">Advanced</strong> Editions</span></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Unified Messaging for email is supported in <span>Government Cloud Plus</span></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Unified Messaging for Mobile Apps is available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions for Marketing Cloud Next <strong>Advanced</strong> Edition and the Marketing Cloud Engagement <strong>Enterprise+</strong> and <strong>Corporate+</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:16.666666666666664%">
        <col style="width:16.666666666666664%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18581e118">Digital Wallet Card</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18581e121">Usage Type</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18581e124">Description</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18581e127">Notes</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Digital Wallet Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d18581e118 ">Salesforce Message Credits - Email</td>

          <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d18581e121 ">Email</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18581e124 ">Salesforce Message Credit usage is calculated based on the number of messages
            sent.</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d18581e127 ">
            <p>You’re charged for all email messages sent from your account, whether they’re
              delivered or not. </p>
            <p style="margin-bottom:0;">Each email sent to a carbon copy (CC) and blind carbon copy (BCC)
              recipient also consumes a Salesforce Message Credit.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Digital Wallet Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d18581e118 ">Salesforce Message Credits - SMS</td>

          <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d18581e121 ">SMS</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18581e124 ">Salesforce Message Credit usage is calculated based on the number of messages
            sent.</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d18581e127 ">
            <p>You’re charged for all mobile-originated (MO) and mobile-terminated (MT) messages,
              whether they’re delivered or not.</p>
            <p style="margin-bottom:0;">Billing rates differ based on country destination and the originating phone number.
              To determine subtype rates, review the rate card at <a href="https://www.salesforce.com/products/salesforce-message-credits/" target="_blank">Multipliers for Salesforce Message
                Credits.</a></p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Digital Wallet Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d18581e118 ">Salesforce Message Credits - RCS</td>

          <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d18581e121 ">RCS</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18581e124 ">Salesforce Message Credit usage is determined by the Message Type including basic
            text, media, or rich cards.</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d18581e127 ">
            <p>You’re charged for all delivered mobile-terminated (MT) messages.
              Mobile-originated (MO) messages are charged only where applicable.</p>
            <p style="margin-bottom:0;">Billing rates differ based on country destination and the originating phone number.
              To determine subtype rates, review the rate card at <a href="https://www.salesforce.com/products/salesforce-message-credits/" target="_blank">Multipliers for Salesforce Message
                Credits.</a></p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Digital Wallet Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d18581e118 ">Salesforce Message Credits - WhatsApp</td>

          <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d18581e121 ">WhatsApp</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18581e124 ">Salesforce Message Credit usage is calculated based on the number of messages
            sent.</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d18581e127 ">Billing rates differ based on the subtype that each message falls into. To
            determine subtype rates, review the rate card at <a href="https://www.salesforce.com/products/salesforce-message-credits/" target="_blank">Multipliers for Salesforce Message Credits.</a> You’re charged
            for all messages delivered from your account.</td>

        </tr>
        <tr class="">
          <td data-label="Digital Wallet Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d18581e118 ">Salesforce Message Credits - Mobile App</td>

          <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d18581e121 ">Mobile App</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18581e124 ">Salesforce Message Credit usage is based on the number of monthly active
            devices.</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d18581e127 ">A device becomes a <a href="https://help.salesforce.com/s/articleView?id=005389040&amp;type=1&amp;language=en_US" target="_blank">monthly active device</a> after the first instance
            in the monthly billing window that it emits a registration or custom event to
            Salesforce. You’re charged for all messages sent from your account, whether they’re
            delivered or not. </td>

        </tr>
        <tr class="">
          <td data-label="Digital Wallet Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d18581e118 "><span>Data Services</span></td>

          <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d18581e121 ">
            <ul>
              <li>Email</li>

              <li>SMS</li>

              <li>WhatsApp</li>

              <li>RCS</li>

            </ul>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18581e124 ">Each email, SMS, RCS, and WhatsApp messaging engagement event ingestion to <span>Data 360</span> generates one record.</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d18581e127 ">&nbsp;</td>

        </tr>
        <tr class="">
          <td data-label="Digital Wallet Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d18581e118 "><span>Data Services</span></td>

          <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d18581e121 ">
            <ul>
              <li>Email</li>

              <li>SMS</li>

              <li>WhatsApp</li>

              <li>RCS</li>

            </ul>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18581e124 ">Profile and consent checks at send time trigger email and SMS accelerated data
            queries. </td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d18581e127 ">&nbsp;</td>

        </tr>
        <tr class="">
          <td data-label="Digital Wallet Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d18581e118 "><span>Data Storage</span></td>

          <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d18581e121 ">
            <ul>
              <li>Email</li>

              <li>SMS</li>

              <li>WhatsApp</li>

              <li>RCS</li>

            </ul>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18581e124 ">Storing messaging engagement events in <span>Data 360</span> consumes Data Storage
            credits.</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d18581e127 "> </td>

        </tr>
      </tbody>
    </table>