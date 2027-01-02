---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0f64226ed004d41bdce73fb12a4cb8cd27ad54ff418a0304f621891dd282a390
title: Create Actions to Show
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce_guided_engagement/guides/guided-engagement-setup-flow.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-guided-engagement/guide/guided-engagement-setup-flow.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fa780a98ead2c1f9070c54789fc84d46e585b0fc6bcf523f4dbf60e9974be7f5
products:
  - Service Cloud
---

# Create Actions to Show

Create the actions and recommendations that you want to users to start from the Actions & Recommendations component. You can show flows, quick actions, and recommendations that result from Next Best Action strategies.

1.  [Create a flow](https://help.salesforce.com/articleView?id=flow_build.htm).

    1.  To create flows that interactively guide your users, use Flow Builder, a point-and-click tool that lets you automate business processes.

        The component can show screen flows, field service mobile flows, and autolaunched flows. You can also define the flow to include stages so that users can see where they are in a series of steps.

        **note:** If you want to pass the parent record ID into a flow when it’s launched from the component, create a flow text input variable named _recordId_. The name is case-sensitive. When an agent launches the flow from the component, the parent record ID is passed into the flow variable. Your flow can then use the parent record ID to update a field in the record, for example.

    2.  [Test your flow](https://help.salesforce.com/articleView?id=flow_test.htm)

        Before you activate your flow, test it and make sure that it’s working as expected.

    3.  [Activate your flow.](https://help.salesforce.com/articleView?id=flow_distribute_activate.htm)

        To appear in the Actions & Recommendations component, your flow must be active.

2.  Create a quick action.

    You can create a global or object-specific quick action and show it in the component. For the quick action to appear in the component, [add it to the record page layout](https://help.salesforce.com/articleView?id=adding_actions_using_ple.htm).

3.  Create offers or actions to recommend to users using Next Best Action strategies.

    1.  [Create recommendations.](https://help.salesforce.com/articleView?id=nba_recommendations_app.htm)

        Recommendations are customized actions and offers that you want to present to users. When you create a recommendation, specify a screen flow that starts when the user accepts the recommendation.

    2.  [Create an action strategy.](https://help.salesforce.com/articleView?id=nba_strategy_builder_creating.htm)

        To determine which recommendations show in the component, create an action strategy. Action strategies use business rules, predictive models, and other data sources to filter recommendations.


**See Also**  


-   [Associate Actions with Records](https://developer.salesforce.com/docs/service/salesforce-guided-engagement/guide/guided-engagement-setup-associate.md)
-   [*Aura Components Developer Guide*: Use Aura Components with Flows](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/components_using_flow.htm)
-   [*Salesforce Help*: Show Users Progress Through a Flow with Stages](https://help.salesforce.com/articleView?id=flow_build_stages.htm)
-   [*Salesforce Help*: Create Global Quick Actions](https://help.salesforce.com/articleView?id=creating_global_actions.htm)
-   [*Salesforce Help*: Create Object-Specific Quick Actions](https://help.salesforce.com/articleView?id=creating_object_specific_actions.htm)
-   [*Salesforce Help*: Einstein Next Best Action](https://help.salesforce.com/articleView?id=einstein_next_best_action.htm)
