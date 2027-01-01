---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a2807282a4ecd0c6c3884d5c0841e963a8b639268e3ed022fdad223df425b733
title: Create a Web Campaign from a Content Zone
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_web_campaign_create_from_content_zone.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_web_campaign_create_from_content_zone.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8148d97272dc8e8f33c9c278705105a44e96df75e0d134656ad4274ffddab840
description: You can create a web campaign from a content zone.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Create a Web Campaign from a Content Zone

You can create a web campaign from a content zone.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d76879e38">Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d76879e38 ">To create campaigns:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d76879e38 ">A role with Campaigns &gt; Create/Edit permissions</td>

          </tr>
        </tbody>
      </table>

1. Navigate to your website where you want to create the campaign.
2. Click the **Extensions** icon in your browser’s toolbar, and select **Salesforce Interactions SDK Launcher**.
3. To log in, enter your credentials.
4. Turn on the **Visual Editor** option.
5. Click **Content Zones** in the Visual Editor hexagon tiles. The defined content zones for the web page appear as areas surrounded by dotted lines.
6. To view information about a content zone, hover over it. The name of the content zone appears, along with options for using it.
    - To view campaigns associated with the content zone, click the double speech bubble icon. You can then clone or edit an existing campaign, or create a campaign for the selected content zone.
    - To view available templates for the content zone, click the **</>** icon. You can then click **+Campaign from Template** to create a campaign from one of the templates associated with the content zone.
7. Finish creating your campaign, and then test and publish it.

#### See Also

- [Test a Campaign Experience](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_web_campaign_experience_test.htm&release=264.0.0&type=5 "Although you can see your web campaign render as you create it, you can also test each campaign experience to see how it will appear to your intended audience. Testing the campaign experience allows you to view it, regardless of the qualification rules at the experience or campaign level. With campaign experience testing, you can review how the experience looks on the page.")
- [Test a Web Campaign](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_web_campaign_test.htm&release=264.0.0&type=5 "Use the campaign testing mode to test your campaigns before you publish them to ensure they display the way you intend.")
- [Publish a Web Campaign](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_web_campaign_publish.htm&release=264.0.0&type=5 "After you thoroughly test your campaign, you publish it to your website so that it’s visible to qualified users.")
- [Campaign Statistics](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_campaign_statistics.htm&release=264.0.0&type=5 "Use Campaign Statistics to measure the impact of your campaigns. The information available on the Campaign Statistics screen helps you analyze where you can make campaign changes to improve results.")