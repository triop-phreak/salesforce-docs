---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e85431427f848edd7bc84084b9b072534fd5fb94425b7706bab45d0fbaa854a8
title: Merchandising Rules in Agentic Commerce Search
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_acs_merchandising_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_acs_merchandising_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2f2837c951652a35dcc1baf9a2735f5cb9f9feb97facf4e5db4eb86ef1e6411d
description: Merchandising rules give you control over specific search results in Agentic Commerce Search for B2C Commerce without replacing AI-driven ranking. Apply them to express business priorities the AI model doesn't address on its own, such as contractual placements, seasonal promotions, or sitewide catalog policies.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Merchandising Rules in Agentic Commerce Search

Merchandising rules give you control over specific search results in Agentic Commerce Search for B2C Commerce without replacing AI-driven ranking. Apply them to express business priorities the AI model doesn't address on its own, such as contractual placements, seasonal promotions, or sitewide catalog policies.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

Rules are optional. When no rule applies, the AI model determines result order entirely. Use a merchandising rule when the condition applies across the site or repeats on a schedule.

Test sort, boost, bury, and merchandising rules after indexing or replication.

- **[Merchandising Rule Components in Agentic Commerce Search](https://help.salesforce.com/s/articleView?id=cc.b2c_acs_how_rules_work.htm&release=264.0.0&type=5)**  
    Use this reference to look up conditions, actions, priority behavior, and configuration guidelines for merchandising rules in Agentic Commerce Search for B2C Commerce.
- **[Merchandising Rule Action Types in Agentic Commerce Search](https://help.salesforce.com/s/articleView?id=cc.b2c_acs_rule_action_types.htm&release=264.0.0&type=5)**  
    Select the right action type for your merchandising rules in Agentic Commerce Search for B2C Commerce. Each action type controls a different aspect of how products rank or appear in results.
- **[Boost and Bury Rules in Agentic Commerce Search](https://help.salesforce.com/s/articleView?id=cc.b2c_acs_boosting.htm&release=264.0.0&type=5)**  
    After Agentic Commerce Search for B2C Commerce determines initial results, boost and bury rules apply a targeted adjustment layer based on catalog attributes. Use them when AI-driven ranking alone doesn't reflect your business priorities.
- **[Create a Merchandising Rule in Agentic Commerce Search](https://help.salesforce.com/s/articleView?id=cc.b2c_acs_create_rule.htm&release=264.0.0&type=5)**  
    In Agentic Commerce Search for B2C Commerce, merchandising rules control product ranking, placement, and visibility for specific queries, categories, or catalog attributes. A rule can target a specific query or category, or apply globally across all searches.
- **[Resolve Rule Conflicts in Agentic Commerce Search](https://help.salesforce.com/s/articleView?id=cc.b2c_acs_resolve_conflicts.htm&release=264.0.0&type=5)**  
    In Agentic Commerce Search for B2C Commerce, conflicts occur when two or more merchandising rules match the same query or category with competing actions. Adjust the rule priority to control which rule takes effect when conditions overlap.
- **[Visually Arrange Product Placement in Agentic Commerce Search](https://help.salesforce.com/s/articleView?id=cc.b2c_acs_visual_merchandiser.htm&release=264.0.0&type=5)**  
    The Visual Merchandiser in Agentic Commerce Search for B2C Commerce shows a live product grid for a specific query or category. Use it to pin, arrange, or hide products in a result set without writing a merchandising rule.