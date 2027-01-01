---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cc16aaa54ac831449dca10b19cff3840bdeb895962a5134297117497ab69a495
title: Customize the Action Performed By Accepting a Recommendation (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_customize_the_action_performed_by_accepting_a_recommendation_70806.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_customize_the_action_performed_by_accepting_a_recommendation_70806.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 08c9b9179d4a92404190f8938f0903707905ae347c90f92aa7867b94b72e0070
description: Accepting a recommendation in the Next Best Action section is associated with an action that is configured in the recommendation record. By default, these actions are set up to launch a Lightning Component that performs the recommended top-up or add-on workflow. You can customize the action that's performed when an agent clicks the button to accept a recommendation.
products:
  - Communications
release: "264"
---
# Customize the Action Performed By Accepting a Recommendation (Managed Package)

Accepting a recommendation in the Next Best Action section is associated with an action that is configured in the recommendation record. By default, these actions are set up to launch a Lightning Component that performs the recommended top-up or add-on workflow. You can customize the action that's performed when an agent clicks the button to accept a recommendation.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

To customize the action associated with accepting a recommendation:

1. Create the workflow that you want to run.
2. Create a process automation flow that launches the required Lightning Component.
    1. In Quick Find, enter Flows and under **Process Automation** click **Flows**.
    2. Create a new flow or modify an existing flow. To modify an existing flow, click the flow and then click **Save As**. You can save your modifications as a new version or as a new flow. If the workflow that you want to run is an OmniScript, then for a new flow, ensure that you specify the Type as Screen Flow.
    3. Create or update the flow as required and associate it with the relevant Lightning Component that you created earlier.
    4. When you're done, run and debug your flow, and when you're satisfied, save it and then activate it.
3. Update the recommendation record to reference the new flow. If you updated an existing flow and didn't create a new flow, you don't need to update the recommendation record. The active version of the flow is used.
    1. In the App Launcher, in the search box, enter Recommendations and then click **Recommendations**.
    2. On the Recommendations page, go to the recommendation that you want to update and in the Actions menu, click **Edit**.
    3. In **Action**, select the action that you want to launch. By default, SFI-NBABuyAddOn is used for add-on recommendations and SFI-NBACashTopUp is used for top-up recommendations.

Related Information

- [Flow Builder Tour](https://help.salesforce.com/s/articleView?id=platform.flow_builder.htm&type=5&language=en_US)
- [Einstein Next Best Actions Considerations](https://help.salesforce.com/s/articleView?id=platform.nba_considerations.htm&type=5&language=en_US)