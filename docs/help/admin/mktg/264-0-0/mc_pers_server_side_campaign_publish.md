---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2a555a21d942e34a06baaf32671a8f5b7ba5dd83133c2afb8e3706989be28b74
title: Publish a Server-Side Campaign
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_server_side_campaign_publish.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_server_side_campaign_publish.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 480894012a8254e2cf2d19aa16389c3a41d685b68294bcaa3e692184e06b8aa7
description: After you test your campaign thoroughly, publish it so that it’s visible to qualified users.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Publish a Server-Side Campaign

After you test your campaign thoroughly, publish it so that it’s visible to qualified users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Premium Edition</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d86995e54">Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d86995e54 ">To publish campaigns:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d86995e54 ">A role with Campaigns Publish/Delete permissions </td>

          </tr>
        </tbody>
      </table>

1. Before publishing your server-side campaign, work with a campaign developer who can use a tool like Postman to preview campaign response data. For more information, see the developer documentation for [Test Experiences (devdoc)](https://developer.salesforce.com/docs/marketing/personalization/guide/server-side-campaigns-templates.html?q=server-side%20campaigns#test-experiences).
2. From the main navigation, select **Server-Side** | **Server-Side Campaigns**.
3. From the campaign list screen, select the campaign.
4. In the campaign details pane, from the campaign state dropdown, select **Published**.
5. A confirmation message indicates that the campaign was published.