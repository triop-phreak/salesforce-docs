---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4a969aad44fdbd90e50daf1119e89d1abfeb5fc96c829ed773174c96585a534c
title: Strategy Builder Filter Element
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/nba_strategy_elements_filter.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.nba_strategy_elements_filter.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0c057935dd3215fdb821bdadb86c749b3a5a744ff3e54f994d223a12f01e1479
description: Create an expression that allows you to block or filter out undesirable recommendations, depending on the context. The expression is evaluated for every recommendation that passes through the branch.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Strategy Builder Filter Element

Create an expression that allows you to block or filter out undesirable recommendations, depending on the context. The expression is evaluated for every recommendation that passes through the branch.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.nba_ref_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Next Best Action.">View supported editions for Next Best Action</a>.</td></tr></tbody></table>

 
| Field | Description |
| --- | --- |
| Label | The name of the element as it appears on the canvas. |
| API Name | The API name of the element. The API name must be unique. |
| Description | Optional description of the element and how it works within the strategy. |
| Filter Expression | Create an expression that is evaluated for each recommendation that you load into your strategy. If the expression is true, the recommendation is allowed through. If false, the recommendation doesn’t progress further through the strategy. Filter Expression accepts Standard Salesforce formulas. For more information, see [Formula Operators and Functions by Context](https://help.salesforce.com/s/articleView?id=platform.customize_functions.htm&language=en_US). |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note Use $Record to reference fields from the context object. The context object is the object where you intend to surface your recommendations and can be changed by editing your strategy and choosing an object under **Object Where Recommendations Display**. Use plain text field labels to reference Recommendation object fields. Examples: $Record.status != 'New', RejectionLabel == ‘No, thanks.’ For more information, see [Write a Strategy Builder Expression](https://help.salesforce.com/s/articleView?id=platform.nba_strategy_expressions.htm&release=264.0.0&type=5 "Create unique expressions using logic from the Salesforce expression builder to filter recommendations, select or deselect branches, and determine which recommendations are available for consideration in a strategy.").

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_example.png)

Example Suppose that you want to surface recommendations on the Case object so your service agents can suggest offers to your customers. If you want to suggest only credit card offers, create a Category field for the Recommendation object. Add a Credit Card Offer category to your field. Add a filter element and use the formula Category\_c = ‘CreditCardOffer’ in **Filter Expression**.

## Usage

Filter is the best way to remove certain recommendations from a strategy branch. Add the element to a branch and create an expression to evaluate every recommendation that passes through the branch.

#### See Also

- [Suggest Options with Recommendation Strategies](https://help.salesforce.com/s/articleView?id=platform.einstein_next_best_action.htm&release=264.0.0&type=5 "Use Einstein Next Best Action to deliver tailored recommendations at the right moment. Define strategies that apply your business logic to surface a few high-value offers such as repairs, discounts, or add-on services. Present the final recommendations in your Automation Lightning app or Experience Builder site.")
- [Create Recommendations](https://help.salesforce.com/s/articleView?id=platform.nba_recommendations_app.htm&release=264.0.0&type=5 "Create offers or actions to recommend to users using Einstein Next Best Action. Recommendations are standard Salesforce records, similar to accounts and contacts, that are processed by strategies and associated with flows. Strategies determine which recommendation records are surfaced using business rules, predictive models, and other data sources. The result of this process is context-specific recommendations that you present to your users.")
- [Display Recommendations](https://help.salesforce.com/s/articleView?id=platform.nba_admin_using_strategies.htm&release=264.0.0&type=5 "After creating a strategy, choose a page to run your strategy and display your recommendations. You can use a Lightning record page, an app’s home page, an Experience Cloud site page, a Visualforce page, or an external site, depending on where you want recommendations to appear.")
- [Formula Operators and Functions by Context](https://help.salesforce.com/s/articleView?id=platform.customize_functions.htm&language=en_US)