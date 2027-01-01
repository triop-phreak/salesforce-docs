---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9135c05eaf589f0cf06bf62c346e2569a63c6c9398050bde7b701cdeffb1a268
title: Test a Web Campaign
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_web_campaign_test.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_web_campaign_test.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2153f965dea70dad6f0c4a246d914fb57d45c8ba75a263a4b6a331935c1ada41
description: Use the campaign testing mode to test your campaigns before you publish them to ensure they display the way you intend.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Test a Web Campaign

Use the campaign testing mode to test your campaigns before you publish them to ensure they display the way you intend.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d83821e38">Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d83821e38 ">To test a web campaign:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d83821e38 ">A role with Campaigns Publish/Delete permissions </td>

          </tr>
        </tbody>
      </table>

Campaign testing mode adheres to all campaign- and experience-level rules, including A/B testing setup. Because the test mode functions as though the campaign is published and visible to your intended audience, it’s possible that your user account doesn’t qualify to see it. So a blank page can display, which doesn’t indicate that the campaign isn’t working.

1. Navigate to your website that has the campaign you want to test.
2. Click the **Extensions** icon in your browser’s toolbar and select **Salesforce Interactions SDK Launcher**.
3. Enable the **Campaign Debugger** option.
4. Click the **Evergage Tools** tab that appears on the side of the browser window.
5. Enter the campaign name you want to test into the **Search Campaigns** field.
6. Select the campaign from the list that appears.
7. Enable the **Testing Mode** option.
8. Click **Apply**.
9. Your site reloads with the campaign, applying all campaign- and experience-level rules.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_note.png)
    
    Note The campaign ID appears at the end of the URL in the format of evergageTestMessages=\[CAMPAIGN\_ID\].
10. Confirm that the campaign looks and behaves as you intend before publishing.
11. Publish your tested campaign so that it’s visible to your intended audience.