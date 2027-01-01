---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c480bcfb4906288f09b8a8c3d5833df85d8ee20b03c3a076e36c4ce9d4c87c7f
title: Use Marketing Cloud Personalization Trends
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_web_campaign_interaction_studio_trend.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_web_campaign_interaction_studio_trend.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 626ba68becfd61d4f8214c1071767ddf9e6ed71b3388bbd15ea59d31cbd323f0
description: Personalization Trends uses social validation to increase conversions. Most consumers are overwhelmed by the product choices available to them and can find it challenging to confidently buy products online. Use view and purchase counters to influence users of your website in real time and build confidence in their product selections.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Use Marketing Cloud Personalization Trends

Personalization Trends uses social validation to increase conversions. Most consumers are overwhelmed by the product choices available to them and can find it challenging to confidently buy products online. Use view and purchase counters to influence users of your website in real time and build confidence in their product selections.

### Required Editions

Before you can build campaigns using trends:

- You must enable the feature in your dataset.
- You need a developer to configure the IS Trends template so you can use it to create a web campaign.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d87511e38">Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d87511e38 ">To use trends:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d87511e38 ">A role with Templates &gt; Create/Edit permissions</td>
          </tr>
        </tbody>
      </table>

Using an item ID and a designated number of lookback minutes, Personalization returns the number of views and recent purchases for the item within that period.

1. From the main navigation menu, select **Settings > General Setup**.
2. Click the **Advanced Options** arrow.
3. Select the check box next to **Enable IS Trends**.
4. Click **Save**.
5. Create a web campaign. For more information, see [Create a Web Campaign](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_web_campaign_create.htm&release=264.0.0&type=5 "Using a web campaign, you can personalize various aspects of your website for your users based on their behavior, affinities, preferences, location, or other qualifying criteria. You can create web campaigns from templates in your dataset. The templates provide a framework that defines the campaign placement, copy and creative locations, and general campaign design.").
6. Select the **IS Trends** template for Experience 1.
7. Configure the following fields:
    
     
    | Field | Description |
    | --- | --- |
    | **Purchases Text** | This text displays after the numerical value for the item’s purchases, such as "recently purchased." |
    | **Visitors Text** | This text displays after the numerical value for the item’s views, such as "customers currently viewing." |
8. Finish creating your campaign, then test and publish it.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_note.png)
    
    Note If the content zone you’re targeting appears on non-PDP pages, add page targeting rules to ensure that the campaign appears only on a PDP.

#### See Also

- [Test a Campaign Experience](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_web_campaign_experience_test.htm&release=264.0.0&type=5 "Although you can see your web campaign render as you create it, you can also test each campaign experience to see how it will appear to your intended audience. Testing the campaign experience allows you to view it, regardless of the qualification rules at the experience or campaign level. With campaign experience testing, you can review how the experience looks on the page.")
- [Test a Web Campaign](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_web_campaign_test.htm&release=264.0.0&type=5 "Use the campaign testing mode to test your campaigns before you publish them to ensure they display the way you intend.")
- [Publish a Web Campaign](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_web_campaign_publish.htm&release=264.0.0&type=5 "After you thoroughly test your campaign, you publish it to your website so that it’s visible to qualified users.")
- [Campaign Statistics](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_campaign_statistics.htm&release=264.0.0&type=5 "Use Campaign Statistics to measure the impact of your campaigns. The information available on the Campaign Statistics screen helps you analyze where you can make campaign changes to improve results.")
- [_Developer Docs_: Marketing Cloud Personalization Trends](https://developer.salesforce.com/docs/marketing/personalization/guide/is-trends.html)