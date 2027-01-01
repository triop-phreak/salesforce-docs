---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e933596a1481a4aa9a5113f2b47096a5a42b8618ac3c01227436f34c1e924625
title: Create a Personalization Campaign
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_campaign_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_campaign_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1302d95367445561795ea2ada3b210c4c9d1720a43c4bcf2bf35f8fa2a6f3296
description: Configure a personalization campaign using a guided configuration process that steps you through creating, mapping, and deploying a personalized experience.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Create a Personalization Campaign

Configure a personalization campaign using a guided configuration process that steps you through creating, mapping, and deploying a personalized experience.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d37202e38">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37202e38 ">To configure a Personalization campaign</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37202e38 ">Personalization User</td>

          </tr>
        </tbody>
      </table>

To create a personalization campaign:

1. From the App Launcher, search for and select **Personalization Campaigns**.
2. Click **New Campaign** to access the guided setup.
3. Click **Go to Guided Setup**.
4. Select a data space to use for the campaign. The data space that you select determines what data is available for use in the campaign.
    
    If your business has multiple data spaces that separate various brands or departments, make sure to select the appropriate dta space for your campaign business goals.
5. Select a profile data graph. The menu shows only profile data graphs contained in the selected data space.
    
    A profile data graph combines and organizes object data into a structured view that Personalization uses to determine what individuals are eligible to receive personalized content. The data graph enables near real-time retrieval of unified customer profiles, based on gathered behavior and engagement data.
    
    Because your Salesforce admin can define a default profile data graph for a data space, selecting a data space can automatically select a profile data graph for you. You can always override this selection, but we recommend that you first contact your Salesforce admin before making changes to default settings.
6. Click **Next**.
7. Select a strategy for the personalization campaign and click **Next**.
    
    Personalization campaign creation currently supports Dynamic Content and Recommendations & Offers strategies. The Dynamic Content strategy is the manual option where you can add a banner, image, or message yourself, and decide exactly who sees it. The Recommendations & Offers strategy uses rules or AI and machine learning to select and deliver personalized content to individuals based on behavior and preferences.
    
    If you select the Recommendations & Offers strategy, you can modify the maximum number of recommendations that you want to return.
8. Select a channel that you want the campaign to use.
    
    You can select either a website or mobile channel. Select a website channel to customize external site pages, landing pages, and messages. Select a mobile channel to customize a mobile app experience. Configuration options are specific to the channel type you select.
9. Depending on which channel you select, choose either a predefined website or mobile app connector that you want to use for deploying the campaign and click **Next**.
10. Select a content schema. The content schema is channel independent and defines available attributes for the campaign. Selecting a content schema displays available templates for use with the selected channel.
11. Choose a predefined experience template to use for the channel you selected and click **Next**.
    
    Only experience templates compatible with the selected channel and content schema appear as options.
    
    Experience templates are channel dependent and define how personalized content appears on a website. If no experience templates appear for your selected content schema, contact your Salesforce admin. For more information about creating experience templates, see [Personalization Experiences](https://help.salesforce.com/s/articleView?id=mktg.persnl_experience.htm&release=264.0.0&type=5 "Create and manage personalization experiences and experience templates to deliver targeted content to your customers.").
12. Define at least one personalization decision for the campaign.
    
    1. Name the decision.
    2. (Optional) Specify a priority for the decision. By default a single decision has a priority of 1. When you create multiple decisions, it’s possible for individuals to qualify for more than one. By prioritizing decisions, you can define what decision Personalization returns to individuals who qualify for multiple decisions.
    3. Choose a status for the decision. By default, all decisions are created in the Live state. However, you can choose to place a decision in the Draft state. Only decisions in the Live state are evaluated for personalization requests.
    
    You can add more than one decision to a campaign. The order you create decisions in determines their initial priority. However, you can modify the priority of any decision you create.
13. For campaigns using a dynamic content strategy, make any desired modifications in the Template Preview section. In this section you define the content that you want the decision to show—call-to-action (CTA) text, header or subheader text, background images, and so on. What options are available for configuration depend on the experience template you selected.
14. For campaigns using a Recommendations & Offers strategy, select a recommender that you want the decision to use.
    
    If you can't find a suitable recommender in the picklist, you can use the **Create New Recommender** button to create a new recommender from the Personalization Recommenders tab.
    
    After creating and saving the new recommender, the guided setup returns you to the campaign configuration. If you choose not to create the new recommender, click **Return to Campaign** to continue with the campaign guided setup.
15. (Optional) Add any merge fields for the content you define in the template. Using merge fields enables you to include profile data directly into your text. For example, you can include your user's first name within a text-based element to greet them personally. See [Add a Merge Field](https://help.salesforce.com/s/articleView?id=mktg.persnl_point_decision_add_merge_fields.htm&release=264.0.0&type=5 "To include profile data in personalization decision text, use merge fields.") for more information.
16. (Optional) Add any targeting rules to define who is eligible for the decision.
    
    If no targeting rules are defined, the decision content is made available to all individuals. For more information about targeting rules, see [Create a Targeting Rule](https://help.salesforce.com/s/articleView?id=mktg.persnl_personalization_point_targeting_rules_create.htm&release=264.0.0&type=5 "A targeting rule determines who's eligible for a personalization decision and which personalized content to return.")
17. Click **Next**.
    
    The Personalization Campaign Details page opens to show the full campaign configuration.
18. Specify a name and optional description for the campaign.
    
    The API name is autogenerated from the campaign name, but you can modify the API name as needed, as long as it's unique.
19. (Optional) To make any changes to the campaign, use the **Back** button to navigate to the page that you want to modify.
20. Click **Save and Finish**.
    
    Personalization creates the campaign. Before you can use the campaign, you must map it to a channel.
21. (Optional) To exit the campaign configuration without mapping it, close the prompt window. You can finish mapping the campaign at any time from the Related tab in the campaign record.
22. To map the campaign, click **Continue to mapping**.
    
    Personalization opens the Related tab for the campaign record. Go to [Map a Campaign Using Web Personalization Manager](https://help.salesforce.com/s/articleView?id=mktg.persnl_campaign_map.htm&release=264.0.0&type=5 "Before you can use a campaign, you must map it to a channel location. You can then test the campaign using the Web Personalization Manager (WPM).") to continue.

Personalization campaigns appear in the Personalization Campaigns tab after they're created. In this tab you can edit, delete, or view individual campaigns.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/images/icon_warning.png)

Warning Editing decisions in a campaign impacts what personalized content appears to customers in all mapped channels for that campaign.

The personalization point created during the guided campaign configuration process appears in the Personalization Points tab. Personalization points created through the campaign process show a **Personalization Campaign** designation in the Source column of the Personalization Points table.

#### See Also

- [Prerequisites for the Personalization Campaign Guided Configuration](https://help.salesforce.com/s/articleView?id=mktg.persnl_campaign_prereq.htm&release=264.0.0&type=5 "Before using the guided campaign configuration, we recommend that you verify certain required components are in place. Having these components defined can make for a more efficient and streamlined configuration experience.")
- [Using the Personalization Campaign Guided Configuration](https://help.salesforce.com/s/articleView?id=mktg.persnl_campaign_using.htm&release=264.0.0&type=5 "Personalization campaign configuration uses a guided workflow to create and test personalized content before deploying it.")
- [Map a Campaign Using Web Personalization Manager](https://help.salesforce.com/s/articleView?id=mktg.persnl_campaign_map.htm&release=264.0.0&type=5 "Before you can use a campaign, you must map it to a channel location. You can then test the campaign using the Web Personalization Manager (WPM).")
- [Assign a Default Data Graph to a Data Space](https://help.salesforce.com/s/articleView?id=mktg.persnl_setup_default_dg_to_ds.htm&release=264.0.0&type=5 "You can assign default profile data graphs to specific data spaces, providing selection guidance for Salesforce Personalization configurations. After the data graph is assigned, it is automatically populated as the default data graph whenever you select its associated data space in a Salesforce Personalization configuration.")
- [Configure a Personalization Content Schema](https://help.salesforce.com/s/articleView?id=mktg.persnl_content_schema_configure.htm&release=264.0.0&type=5 "To make sure that the requesting app consistently renders your personalization output the same way, you use a personalization content schema (formerly called a response template) to define the shape of the personalization data.")
- [Add a Decision to a Personalization Point](https://help.salesforce.com/s/articleView?id=mktg.persnl_personalization_point_decision_add.htm&release=264.0.0&type=5 "A decision consists of targeting rules. The personalization point uses the decision to determine whether the individual who is engaging with your website or app is eligible to receive personalization content.")
- [Create a Targeting Rule](https://help.salesforce.com/s/articleView?id=mktg.persnl_personalization_point_targeting_rules_create.htm&release=264.0.0&type=5 "A targeting rule determines who's eligible for a personalization decision and which personalized content to return.")