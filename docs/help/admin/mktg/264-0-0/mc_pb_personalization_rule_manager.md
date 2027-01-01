---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6d118941dc328c5a815c96eba63ed7bb4167591ed607606543cc8a528d7332b3
title: Einstein Recommendations Rule Manager
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pb_personalization_rule_manager.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pb_personalization_rule_manager.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 12dcc8fbb9f18ca852ce141806ca45e6680789883048cb439af91c84d6f6377b
description: Use Rule Manager to refine Einstein Recommendations for email and web.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Einstein Recommendations Rule Manager

Use Rule Manager to refine Einstein Recommendations for email and web.

You can create rules for these things:

- All web and email recommendations.
- Specific SKUs with the ability to search the attribute field within the catalog.
- Product or content release date using the release date field in the catalog.
- Greater-than or less-than rules for numeric values such as dates, prices, and ratings.

Contact Events are conditional statements to fulfill actions in rules only when the user meets specified criteria, such as:

- Past purchase includes a chosen attribute value.
- Past view includes a chosen attribute value.
- The last visit was greater than or less than X days ago.

Content Attributes are conditional statements to fulfill actions in rules only when the content being viewed meets specified criteria. All catalog attributes are available. Rules must reference the item SKU ID in the recommendation call to work properly. Attributes are case-sensitive.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/images/icon_note.png)

Note If you use a SKU ID that isn’t a master product in your catalog, the images don't generate correctly. Image generation is applied only for master products.

The Actions section is the heart of the Rule Manager and lets you add business logic to the recommendation engine. The Rule Manager limits or filters out recommendations based on a condition or makes certain characteristics more or less likely to be recommended in a call.

- **[Rule Manager Options](https://help.salesforce.com/s/articleView?id=mktg.mc_pb_rule_manager_dashboard.htm&release=264.0.0&type=5)**  
    To refine your email and web recommendations, use the rules in Einstein Recommendations Rule Manager.
- **[Common Einstein Recommendations Rule Types](https://help.salesforce.com/s/articleView?id=mktg.mc_pb_common_rule_types.htm&release=264.0.0&type=5)**  
    To create your own algorithm, use rules in the Einstein Recommendations Rule Manager tool. A rule can override top-performing algorithms and negatively impact predictive performance, so we recommend that you use rules sparingly.
- **[Configure a Rule](https://help.salesforce.com/s/articleView?id=mktg.mc_pb_configure_a_rule.htm&release=264.0.0&type=5)**  
    Configure a rule to refine Einstein Recommendations.

#### See Also

- [Rule Manager Options](https://help.salesforce.com/s/articleView?id=mktg.mc_pb_rule_manager_dashboard.htm&release=264.0.0&type=5 "To refine your email and web recommendations, use the rules in Einstein Recommendations Rule Manager.")