---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 15f7a072cb6f71dceddba9cce5048145e7383999fa814b42781fe5dc25e96600
title: Display Recommendations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/nba_admin_using_strategies.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.nba_admin_using_strategies.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 789f1f38c2c4c759f86b9271110ac033419322043d9e4b5464fc5f99f35274a7
description: After creating a strategy, choose a page to run your strategy and display your recommendations. You can use a Lightning record page, an app’s home page, an Experience Cloud site page, a Visualforce page, or an external site, depending on where you want recommendations to appear.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Display Recommendations

After creating a strategy, choose a page to run your strategy and display your recommendations. You can use a Lightning record page, an app’s home page, an Experience Cloud site page, a Visualforce page, or an external site, depending on where you want recommendations to appear.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.nba_ref_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Next Best Action.">View supported editions for Next Best Action</a>.</td></tr></tbody></table>

## Lightning Page (Lightning App Builder)

- On a Lightning page in Lightning App Builder, create, edit, or clone a record page.
- Drag Einstein Next Best Action from the component list to the location on the page where you want to display it.
- Choose an action strategy and the number of recommendations that you want the component to display.

If you want to show users flows and quick actions in addition to recommendations, use the Actions & Recommendations component on your Lightning record page. You can create an Actions & Recommendations deployment that specifies action strategies and how you want your recommendations to appear.

## App Home Page

- Create a strategy for the Next Best Action component. Use global variables such as $User.Id when you create the strategy. Use global variables because the home page isn’t a record page and isn’t associated with objects, like Case, Account, or Product.
- Navigate to your org’s Home page.
- Click ![Gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/resources-global/_corporate/images/gear.png), and select Edit Page.
- From the list of Lightning components on the left (1), drag the Einstein Next Best Action component to the home page (2).

![Adding the NBA component to a home page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/next_best_action/nba_component_to_homepage.png)

## Experience Builder Site Page (Experience Builder)

- In Experience Builder, create or edit a site page.
- Drag Suggested Actions from the component list to the location on the page where you want to display it.

Visualforce Page: Use Lightning Out to add the lightning:nextBestAction component.

Custom Apps: Add Einstein Next Best Action functionality into your app with the global lightning:nextBestAction component.

- **[Einstein Next Best Action Component](https://help.salesforce.com/s/articleView?id=platform.nba_lab_cmp.htm&release=264.0.0&type=5)**  
    Einstein Next Best Action uses strategies that apply your org’s business rules to display context-sensitive suggested offers and actions on your Lightning record pages.

#### See Also

- [Suggested Actions](https://help.salesforce.com/s/articleView?id=experience.rss_suggested_actions_component.htm&language=en_US)
- [Flow Builder for Service and the Actions & Recommendations Component](https://help.salesforce.com/s/articleView?id=service.console_lex_guided_action_list_component.htm&language=en_US)
- [_Lightning Aura Components Developer Guide:_ Add Aura Components to Any App with Lightning Out (Beta)](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/lightning_out.htm)
- [Einstein Next Best Actions Considerations](https://help.salesforce.com/s/articleView?id=platform.nba_considerations.htm&release=264.0.0&type=5 "Keep these considerations in mind when working with strategies and recommendations.")