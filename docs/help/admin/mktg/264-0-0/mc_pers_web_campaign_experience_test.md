---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7971dfc2292d3fc936f17c78e4afbe3dc9522b25ae6fbe497e2c636d63742c8d
title: Test a Campaign Experience
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_web_campaign_experience_test.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_web_campaign_experience_test.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 352b94dcd49f3b3d35f7378e865cb8ee907e56d474b15c0af7667450dc589105
description: Although you can see your web campaign render as you create it, you can also test each campaign experience to see how it will appear to your intended audience. Testing the campaign experience allows you to view it, regardless of the qualification rules at the experience or campaign level. With campaign experience testing, you can review how the experience looks on the page.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Test a Campaign Experience

Although you can see your web campaign render as you create it, you can also test each campaign experience to see how it will appear to your intended audience. Testing the campaign experience allows you to view it, regardless of the qualification rules at the experience or campaign level. With campaign experience testing, you can review how the experience looks on the page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d71716e38">Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d71716e38 ">To test a campaign experience:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d71716e38 ">A role with Campaigns Publish/Delete permissions </td>

          </tr>
        </tbody>
      </table>

1. Navigate to your website that has the campaign you want to test.
2. Click the **Extensions** icon in your browser’s toolbar and select **Salesforce Interactions SDK Launcher**.
3. Enter your login credentials.
4. Turn on the **Visual Editor** option.
5. Select **Campaign > View List** from the Visual Editor hexagon tiles.
6. Click the **Edit Campaign** button for the campaign you want to test.
7. In the campaign editor, click the three dots next to the name of the experience you want to test, and select **Test** from the menu that appears.
8. Your site opens in a new browser tab with the campaign experience visible on screen.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_note.png)
    
    Note The experience ID appears at the end of the URL in the format ofevergageTestMessages=\[EXPERIENCE\_ID\].
9. Finish creating your web campaign and then test it.