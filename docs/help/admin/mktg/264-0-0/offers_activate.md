---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f4f983f11a29d129298504639b46420aea137dbbc66a86afcb0209dac9bd5f15
title: Activate Offers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/offers_activate.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.offers_activate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 88fd55a995fddf8eeb55d9be75d112a5e30e4d4654df63317f44a9e55e2e68fd
description: When your offers and offer treatments are approved, you can activate offers to share them with customers in different formats by using various communication channels.
products:
  - Marketing
release: "264"
---
# Activate Offers

When your offers and offer treatments are approved, you can activate offers to share them with customers in different formats by using various communication channels.

## Offer Communication Strategies

You can send static, predetermined offers to segments or deliver personalized recommendations to individual customers.

- Static Offers: Use the same, predetermined offer treatments for all customers in a campaign. They’re best suited for predetermined offers, such as seasonal offers and product launches, that apply to all customers in a segment. For example, festive offers with discounts on all winter apparel in a specific geography.
- Personalized Offers: Use real-time personalization to deliver targeted offer treatments for each customer based on factors such as interests, purchase history, and behavior. They’re best suited for large product catalogs, behavioral targeting, and re-engagement campaigns. For example, end-of-season sale offers on large apparel catalogs.

## Offer Communication Mechanisms

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:40%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23489e55">Communication Channel</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23489e58">Supported Formats</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23489e61">Supported Strategies</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23489e64">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Communication Channel" class="slds-cell-wrap" style="vertical-align:top;" headers="d23489e55 "><a href="https://help.salesforce.com/s/articleView?id=mktg.offers_activation_mce.htm&amp;release=264.0.0&amp;type=5" title="Marketing managers can use the Offer content block to design personalized offer emails and send the emails by using journeys in Marketing Cloud Engagement.">Marketing Cloud
                Engagement</a></td>

            <td data-label="Supported Formats" class="slds-cell-wrap" style="vertical-align:top;" headers="d23489e58 ">Email</td>

            <td data-label="Supported Strategies" class="slds-cell-wrap" style="vertical-align:top;" headers="d23489e61 ">Static, Personalized</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d23489e64 ">Marketing managers create journeys to send offers with different offer
              treatments at different stages of a user journey.</td>

          </tr>
          <tr class="">
            <td data-label="Communication Channel" class="slds-cell-wrap" style="vertical-align:top;" headers="d23489e55 "><a href="https://help.salesforce.com/s/articleView?id=mktg.offers_activation_mc_next.htm&amp;release=264.0.0&amp;type=5" title="Marketing managers get communication templates with an offer launch message and a follow-up reminder message for email, SMS, push notification, and WhatsApp channels. After an offer is ready for activation, marketing managers can create an outbound engagement to automate message delivery to offer target audiences.">Marketing Cloud Next
                with Outbound Engagement</a></td>

            <td data-label="Supported Formats" class="slds-cell-wrap" style="vertical-align:top;" headers="d23489e58 ">Email, SMS, Push Notification, WhatsApp</td>

            <td data-label="Supported Strategies" class="slds-cell-wrap" style="vertical-align:top;" headers="d23489e61 ">Static, Personalized</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d23489e64 ">Marketing managers create outbound engagements to send offer messages across
              email, SMS, push notification, and WhatsApp channels at different stages of a user
              journey, using content from offer treatments.</td>

          </tr>
          <tr class="">
            <td data-label="Communication Channel" class="slds-cell-wrap" style="vertical-align:top;" headers="d23489e55 "><a href="https://developer.salesforce.com/docs/atlas.en-us.real_time_offer_management.meta/real_time_offer_management/connect_resources_eligible_offers.htm" target="_blank">Eligible Offers API</a></td>

            <td data-label="Supported Formats" class="slds-cell-wrap" style="vertical-align:top;" headers="d23489e58 ">Integration with Mobile Apps and Websites</td>

            <td data-label="Supported Strategies" class="slds-cell-wrap" style="vertical-align:top;" headers="d23489e61 ">Static</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d23489e64 ">
              <p style="margin-bottom:0;">Integration users use the API to show customers their eligible offers on external
                sites.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Communication Channel" class="slds-cell-wrap" style="vertical-align:top;" headers="d23489e55 "><a href="https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/decisioning-api-reference.html" target="_blank">Decisioning API</a></td>

            <td data-label="Supported Formats" class="slds-cell-wrap" style="vertical-align:top;" headers="d23489e58 ">Integration with Mobile Apps and Websites</td>

            <td data-label="Supported Strategies" class="slds-cell-wrap" style="vertical-align:top;" headers="d23489e61 ">Personalized</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d23489e64 ">Integration users use the API to show personalized offers and offer treatments,
              on external sites, based on real-time user activity.</td>

          </tr>
        </tbody>
      </table>

- **[Send Offer Emails from Marketing Cloud Engagement](https://help.salesforce.com/s/articleView?id=mktg.offers_activation_mce.htm&release=264.0.0&type=5)**  
    Marketing managers can use the Offer content block to design personalized offer emails and send the emails by using journeys in Marketing Cloud Engagement.
- **[Send Offer Messages from Marketing Cloud Next with Outbound Engagement](https://help.salesforce.com/s/articleView?id=mktg.offers_activation_mc_next.htm&release=264.0.0&type=5)**  
    Marketing managers get communication templates with an offer launch message and a follow-up reminder message for email, SMS, push notification, and WhatsApp channels. After an offer is ready for activation, marketing managers can create an outbound engagement to automate message delivery to offer target audiences.