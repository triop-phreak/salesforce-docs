---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7755f22934a51b26caa7df219b7dcae39ba66daecd85db79e0cfcab73fa4e7fc
title: Clone a Web Campaign
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_web_campaign_clone.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_web_campaign_clone.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9b91fec3c99ff52a0c16689c0ae088f85f17e198da0138bda60c243856b17a64
description: You can clone a web campaign so you can reuse all or part of it in another web campaign. For example, if you have a web campaign with experiences and templates you want to use, but want to change the rules, you can clone the campaign. Then you adjust the rules, test the campaign, and publish it.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Clone a Web Campaign

You can clone a web campaign so you can reuse all or part of it in another web campaign. For example, if you have a web campaign with experiences and templates you want to use, but want to change the rules, you can clone the campaign. Then you adjust the rules, test the campaign, and publish it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d64766e38">Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d64766e38 ">To clone a web campaign:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d64766e38 ">A role with Campaigns Create/Edit permissions</td>

          </tr>
        </tbody>
      </table>

1. Navigate to your website that has the campaign you want to clone.
2. Click the **Extensions** icon in your browser’s toolbar and select **Salesforce Interactions SDK Launcher**.
3. Turn on the **Visual Editor** option.
4. Select **Campaigns > View List** from the Visual Editor hexagon tiles.
5. Search for and locate the campaign you want to clone.
6. Click the **Clone** icon.
7. The campaign opens in the campaign editor with the original campaign name preceded by \[CLONE\].
8. Click the name and edit it as necessary.
9. Click **Save**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_note.png)
    
    Note The campaign remains in a draft state until you click **Publish**.
10. Make any necessary modifications, and click **Save**.
11. When you’re done modifying the campaign, click **Close**.
12. Test and publish your campaign.

#### See Also

- [Test a Campaign Experience](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_web_campaign_experience_test.htm&release=264.0.0&type=5 "Although you can see your web campaign render as you create it, you can also test each campaign experience to see how it will appear to your intended audience. Testing the campaign experience allows you to view it, regardless of the qualification rules at the experience or campaign level. With campaign experience testing, you can review how the experience looks on the page.")
- [Test a Web Campaign](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_web_campaign_test.htm&release=264.0.0&type=5 "Use the campaign testing mode to test your campaigns before you publish them to ensure they display the way you intend.")
- [Publish a Web Campaign](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_web_campaign_publish.htm&release=264.0.0&type=5 "After you thoroughly test your campaign, you publish it to your website so that it’s visible to qualified users.")
- [Campaign Statistics](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_campaign_statistics.htm&release=264.0.0&type=5 "Use Campaign Statistics to measure the impact of your campaigns. The information available on the Campaign Statistics screen helps you analyze where you can make campaign changes to improve results.")