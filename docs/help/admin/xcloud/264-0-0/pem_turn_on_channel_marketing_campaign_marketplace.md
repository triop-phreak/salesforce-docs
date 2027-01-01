---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fbce692f46d6854be52a2764eb481f9a9d89c8c41c84ddea962b6cc7e3c63bec
title: Turn On Channel Marketing and Campaign Marketplace for Partners
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/pem_turn_on_channel_marketing_campaign_marketplace.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.pem_turn_on_channel_marketing_campaign_marketplace.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 22c1c351a72eb512087eaae6be9a729f866442d78aecdda9f5b213cabae2250d
description: Prepare Distributed Marketing, user access, email sharing, and CMS content before partners use vendor-approved campaigns.
products:
  - Partner Cloud
  - Cross Cloud
release: "264"
---
# Turn On Channel Marketing and Campaign Marketplace for Partners

Prepare Distributed Marketing, user access, email sharing, and CMS content before partners use vendor-approved campaigns.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, and <strong>Unlimited</strong> Editions in Agentforce for Sales with Partner Ecosystem Management - Members, Partner Ecosystem Management - Login.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d8285e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8285e69 ">To set up Channel Marketing and Campaign Marketplace for partners:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8285e69 ">ChannelMarketingforAdminUsers</td>

          </tr>
        </tbody>
      </table>

Before you begin, turn on Distributed Marketing and Alerts Settings, obtain the required Partner Ecosystem Management and Marketing Cloud licenses, and assign access to Salesforce Go.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-partner_cloud-264-0-0-production-enus/54b25c0e-6536-4ff0-aadd-b2ecaa96092f/images/icon_important.png)

Important After you turn on the Distributed Marketing features for partners, you can’t turn them off.

1. From **Salesforce Go**, open the setup experience for **Channel Marketing**.
2. Turn on **Campaign Marketplace for Partners**.
3. Turn on sending Distributed Marketing messages from partner Experience Cloud sites.
4. Select the internal users who manage Channel Marketing, and assign the recommended access group.
5. Select the partner users who work with campaigns, and assign the recommended Experience Cloud access group.
6. Add an organization-wide email address for the Distributed Marketing flow and email templates.
7. In **Sharing Settings**, set the default internal and external access for list emails to **Public Read/Write**.
8. In the Marketing app, open the Marketing Cloud CMS workspace and add the partner site as a channel.