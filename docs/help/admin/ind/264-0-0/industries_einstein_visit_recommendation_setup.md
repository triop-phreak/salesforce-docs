---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d818166c28a21da8aa6eb062bae07a61129b7a66fb6ff5ff3a969de4be2f3833
title: Set Up Einstein Visit Recommendations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/industries_einstein_visit_recommendation_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.industries_einstein_visit_recommendation_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fb4791071797381c7ad50bfb526d82082844e841e992a510a53fccfb19c8aefc
description: To set up Einstein Visit Recommendations you can either create a flow strategy or a next best action strategy.
products:
  - Consumer Goods
release: "264"
---
# Set Up Einstein Visit Recommendations

To set up Einstein Visit Recommendations you can either create a flow strategy or a next best action strategy.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> editions where Consumer Goods Cloud is enabled.</td></tr></tbody></table>

If sales managers and field reps have varied requirements based on the visit recommendations to be provided, you can create multiple strategies. When they request recommendations, sales managers and field reps can select the strategy that caters to their unique requirements.

- **[Per Transaction Limits for Visit Recommendations](https://help.salesforce.com/s/articleView?id=ind.industries_einstein_considerations_limit_transaction.htm&release=264.0.0&type=5)**  
    Salesforce strictly enforces limits to ensure that any runaway flows don’t monopolize shared resources in the multitenant environment. Per transaction limits, which Apex enforces, govern flows.
- **[Create a Flow Strategy for Visit Recommendations](https://help.salesforce.com/s/articleView?id=ind.industries_einstein_visit_recommendation_flow_strategy.htm&release=264.0.0&type=5)**  
    Create a flow to use as a strategy for Einstein Visit Recommendations.
- **[Set Up Einstein Visit Recommendations Using Apex](https://help.salesforce.com/s/articleView?id=ind.industries_eisntein_setup_task_recco_using_apex.htm&release=264.0.0&type=5)**  
    You can use Apex to select a list of specific stores that Einstein must provide visit recommendations for. You can then create a flow and add the Apex Class as an Action element.
- **[Create a Visit Recommendation Next Best Action Strategy](https://help.salesforce.com/s/articleView?id=ind.industries_einstein_visit_recommendation_strategy.htm&release=264.0.0&type=5)**  
    Create a visit recommendation strategy that allows Einstein to provide visit recommendations. First, create a flow because a strategy is run using an active flow. When sales managers and field reps create a visit recommendation request, they select a strategy that’s used to create recommendations.
- **[Create a Flow to Run Your Visit Recommendation Strategy](https://help.salesforce.com/s/articleView?id=ind.industries_einstein_visit_recommendation_flow.htm&release=264.0.0&type=5)**  
    Active flows run strategies created in Einstein Next Best Action. You can create a flow and use it to run one or more visit recommendation strategies.
- **[Create a Visit Frequency Next Best Action Strategy](https://help.salesforce.com/s/articleView?id=ind.industries_einstein_visit_frequency_strategy.htm&release=264.0.0&type=5)**  
    Create a visit frequency strategy that allows Einstein to provide optimal store visit recommendations. First, create a flow because a strategy is run using an active flow. When sales managers and field reps create a visit frequency request, they select a strategy that’s used to create recommendations.
- **[Create a Strategy by Using Einstein Predictions](https://help.salesforce.com/s/articleView?id=ind.industries_einstein_strategy_with_prediction_builder.htm&release=264.0.0&type=5)**  
    Create a strategy based on predictions or rules. If you want predictions-based visit recommendations, then create predictions using the Einstein Prediction Builder. And map the prediction fields in the strategy.
- **[Recommend Visits for Specific Stores](https://help.salesforce.com/s/articleView?id=ind.industries_einstein_visit_recommendation_strategy_apex.htm&release=264.0.0&type=5)**  
    Use Apex to select a list of stores that you want Einstein to provide visit recommendations for. After you create an Apex action, use the Generate element in your strategy to select the Apex action.
- **[Example Visit Recommendation Strategy](https://help.salesforce.com/s/articleView?id=ind.industries_einstein_visit_recommendation_example.htm&release=264.0.0&type=5)**  
    Here’s an example to show how an admin can create a visit recommendation strategy in a Salesforce org.