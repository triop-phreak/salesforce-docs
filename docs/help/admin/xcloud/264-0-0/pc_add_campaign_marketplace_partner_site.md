---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f6f1143fab3e4aeaeae51ec048889d07b31f2d7f3405585ac5493c605cb2a306
title: Add Campaign Marketplace to a Partner Experience Cloud Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/pc_add_campaign_marketplace_partner_site.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.pc_add_campaign_marketplace_partner_site.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 05121a01a4382bc05c22335889ddfc8090598c57688a96a54b9354986b259422
description: Give partner users a site page where they can browse approved campaigns and start the campaign sign-up process.
products:
  - Partner Cloud
  - Cross Cloud
release: "264"
---
# Add Campaign Marketplace to a Partner Experience Cloud Site

Give partner users a site page where they can browse approved campaigns and start the campaign sign-up process.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, and <strong>Unlimited</strong> Editions in Agentforce for Sales with Partner Ecosystem Management - Members, Partner Ecosystem Management - Login.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d9641e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9641e69 ">To add Campaign Marketplace to a partner Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9641e69 ">Create and Set Up Experiences AND View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

Turn on Channel Marketing and Campaign Marketplace for partners.

Add the partner site as a channel in the Marketing Cloud CMS workspace.

1. From Setup, open **Digital Experiences**, and then open **All Sites**.
2. Open Experience Builder for the partner site.
3. Open the page where partners browse marketing campaigns.
4. From the **Components** panel, drag the **Campaign Marketplace** component to the page.
5. In the component properties, select the campaign attributes that appear on each campaign card.
6. Preview the page as a partner user and verify that partner-facing campaigns appear.
7. Publish the site.