---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2735660886ef00e68540fd45bb0807a948d70cb219425baa2b4d79d8f1d67ddc
title: Implement Tracking Code for Third-Party Cookies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_implement_tracking_code.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_implement_tracking_code.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bc327660df3780bfa34692cad5d7b8461dd96aeb00d984cf7e21a06c7e764783
description: If you still use third-party tracking, you can copy the code and place it on your web pages. Use tracking code only on high-value web pages like a product listing or landing page.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Implement Tracking Code for Third-Party Cookies

If you still use third-party tracking, you can copy the code and place it on your web pages. Use tracking code only on high-value web pages like a product listing or landing page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d82561e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d82561e60 ">To view tracking code:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d82561e60 ">
              <span>Account Engagement Administrator or Marketing
                role</span>
            </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_important.png)

Important To protect the privacy of your prospects and provide a more secure browsing experience, [upgrade your business unit to use first-party tracking](https://help.salesforce.com/s/articleView?id=mktg.pardot_admin_first_party_cookie_parent.htm&language=en_US). Then [implement the first-party tracking code](https://help.salesforce.com/s/articleView?id=mktg.pardot_admin_first_party_tracking_implement_tracking_code.htm&language=en_US).

Place tracking code on web pages that are key to your marketing efforts where tracking activity is valuable. Don’t place the code on more general pages like the home page on your website.

1. Turn On Third-Party Tracking
    
    To show **View Tracking Code** for individual campaigns, turn on third-party tracking.
    
    1. Go to **Account Engagement Settings** and select **Edit**.
    2. In the **First-Party Tracking** section, select **Use third-party tracking**.
2. Generate Tracking Code from a Tracker Domain
    
    If third-party tracking is turned off, generate tracking code from a tracker domain.
    
    1. Go to **Domain Management**.
    2. Open a tracker domain, and select **Tracking Code Generator**.
3. Copy Tracking Code from a Campaign
    
    To copy third-party tracking code from an individual campaign, complete these steps.
    
    1. In Account Engagement, select **Marketing**, and then select **Campaigns**.
    2. In the Lightning app, select **Account Engagement Campaigns**.
        
        The Account Engagement Campaigns tab isn’t visible by default. An admin must add it.
    3. Open the campaign that you want to track.
    4. Select **View Tracking Code**, and copy the code.
    5. In your web page HTML, paste the campaign tracking code before the closing `</body>` tag.

#### See Also

- [Prospects with Paused Activity Tracking](https://help.salesforce.com/s/articleView?id=mktg.pardot_paused_prospects.htm&release=264.0.0&type=5 "When a prospect is paused due to bot-like activity, an icon appears next to their name on the prospect table, and an error appears on their prospect record. Paused prospects aren't eligible for automations, including dynamic lists.")