---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f4a915b6ffd0f0ee489b2f8c3f2067dc8d7e3478c0d23701f6ebfecfd8fff275
title: Map a Campaign Using Web Personalization Manager
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_campaign_map.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_campaign_map.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 75d7a97992fa7039edf518b7b316d2e343da363615ef2e03a545daf478d0e06b
description: Before you can use a campaign, you must map it to a channel location. You can then test the campaign using the Web Personalization Manager (WPM).
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Map a Campaign Using Web Personalization Manager

Before you can use a campaign, you must map it to a channel location. You can then test the campaign using the Web Personalization Manager (WPM).

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d24732e38">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d24732e38 ">To map a Personalization campaign</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24732e38 ">Personalization User</td>

          </tr>
        </tbody>
      </table>

To map a personalization campaign:

1. If you are finishing mapping a location for a new campaign, skip to step 5.
2. From the App Launcher, search for and select **Personalization Campaigns**.
3. Locate the campaign that you want to map in the campaigns table and select **View** from the action menu.
4. Select the Related tab in the campaign record.
5. In the Related tab, at the bottom of the campaign mapping card, click Finish mapping location.
    
    Web Personalization Manager opens using the web site URL associated with the web connector defined for the campaign. Because you access Web Personalization Manager directly from the record, there’s no need to log in.
6. Navigate to the desired web page, and locate the element on the webpage where you want the experience template values to appear.
7. Click **Select Element** from the WPM Location tab, and then hover over and select the element on the page that you want to use.
8. To preview the experience and validate the configuration, click **Preview** at the top of the website page.
9. After you finish previewing the campaign, cancel the preview, and toggle the campaign state to **Enabled**.
10. To go live with your campaign, click **Save**.

#### See Also

- [Prerequisites for the Personalization Campaign Guided Configuration](https://help.salesforce.com/s/articleView?id=mktg.persnl_campaign_prereq.htm&release=264.0.0&type=5 "Before using the guided campaign configuration, we recommend that you verify certain required components are in place. Having these components defined can make for a more efficient and streamlined configuration experience.")
- [Using the Personalization Campaign Guided Configuration](https://help.salesforce.com/s/articleView?id=mktg.persnl_campaign_using.htm&release=264.0.0&type=5 "Personalization campaign configuration uses a guided workflow to create and test personalized content before deploying it.")
- [Create a Personalization Campaign](https://help.salesforce.com/s/articleView?id=mktg.persnl_campaign_create.htm&release=264.0.0&type=5 "Configure a personalization campaign using a guided configuration process that steps you through creating, mapping, and deploying a personalized experience.")
- [Web Personalization Manager for Salesforce Personalization](https://help.salesforce.com/s/articleView?id=mktg.persnl_web_personalization_manager.htm&release=264.0.0&type=5 "Salesforce Personalization in Marketing Cloud Next can manage personalized content on non-Salesforce websites. Use Web Personalization Manager to create and refresh tailored experiences that appear at the right moment and location using customer interaction data captured by Salesforce Interactions Web SDK, along with AI-driven recommendations. You can create multiple personalization experiences and designate specific ones for different pages of your website, improving relevance and visitor engagement.")
- [Access Web Personalization Manager](https://help.salesforce.com/s/articleView?id=mktg.persnl_wpm_access_web_personalization_manager.htm&release=264.0.0&type=5 "Open Web Personalization Manager directly from your website's record page in Data Cloud Setup. If you prefer, you can also open it by adding a query string to your website URL.")
- [Create an Experience Template](https://help.salesforce.com/s/articleView?id=mktg.persnl_experience_template_create.htm&release=264.0.0&type=5 "Create an experience template from scratch or start with a global template. For a web experience, define the content and variables it uses. If the selected template type supports JavaScript, you can also add behavior for the rendered content.")