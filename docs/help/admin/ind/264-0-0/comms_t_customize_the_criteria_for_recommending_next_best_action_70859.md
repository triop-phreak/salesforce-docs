---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3b7679aeab5fa97d6e2fd9de205aede795f45dcadb30d1ef9716f7a64cb620de
title: Customize the Criteria for Recommending Next Best Action (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_customize_the_criteria_for_recommending_next_best_action_70859.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_customize_the_criteria_for_recommending_next_best_action_70859.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 91556e35359c1db96793c45493601b31f0f84fb140b76575e7db4a3745fe1d4f
description: The secret sauce of next best action recommendations is the strategy. A strategy is a process automation flow that holds all the decision points, criteria, and values for determining whether retention or lock-in products are recommended for a subscriber. Based on the values you provide in the strategy, the strategy returns a list of products that match the specified search criteria. The strategy ensures that the best products are returned for a given subscriber's usage patterns.
products:
  - Communications
release: "264"
---
# Customize the Criteria for Recommending Next Best Action (Managed Package)

The secret sauce of next best action recommendations is the strategy. A strategy is a process automation flow that holds all the decision points, criteria, and values for determining whether retention or lock-in products are recommended for a subscriber. Based on the values you provide in the strategy, the strategy returns a list of products that match the specified search criteria. The strategy ensures that the best products are returned for a given subscriber's usage patterns.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

By default, in Multiplay Subscription Management we use SFI-NBARecommendationStrategy to return next best action recommendations to show on the agent console. To customize this strategy or create a new strategy:

1. In Quick Find, enter Flows and under **Process Automation** click **Flows**.
2. Create a new flow or modify the existing SFI-NBARecommendationStrategy flow. To modify an existing flow, click the flow and then click **Save As**. You can save your modifications as a new version or as a new flow. If you create a new flow, ensure that you specify the **Type** as **Recommendation Strategy**.
3. Click the elements in the strategy to view or modify the recommendation criteria.
    
    Update the values for the recommendation criteria and the product search criteria as required.
4. By default, the Decision elements in the strategy consider the following criteria to determine whether a recommendation should be made:
    
    - Churn score
    - Last 30 Days Usage GB
    - Last 30 Days Data Spend
    
    These values are calculated by Einstein Discovery and are stored in fields on the subscription record.
5. By default, the Get Records elements in the strategy consider the following product attributes to fetch the relevant recommendation products:
    
    - Type
    - Main Feature Term in Days
    - Main Feature Unit of Measure
    - Main Feature Quantity
6. When you're done, run and debug your flow, and when you're satisfied, save it and then activate it.

Related Information

- [Building a Strategy](https://help.salesforce.com/s/articleView?id=platform.nba_building_a_strategy.htm&type=5&language=en_US)