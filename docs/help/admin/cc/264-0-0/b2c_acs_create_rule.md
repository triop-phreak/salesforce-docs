---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cdbe0bedf5ee41f562c2f5f37c6bf5557167342193ac7431103754970063b3a0
title: Create a Merchandising Rule in Agentic Commerce Search
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_acs_create_rule.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_acs_create_rule.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1041405d0542ddc73cf03c522f9074e131f8a7977fad1993544248919fd952ec
description: In Agentic Commerce Search for B2C Commerce, merchandising rules control product ranking, placement, and visibility for specific queries, categories, or catalog attributes. A rule can target a specific query or category, or apply globally across all searches.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Create a Merchandising Rule in Agentic Commerce Search

In Agentic Commerce Search for B2C Commerce, merchandising rules control product ranking, placement, and visibility for specific queries, categories, or catalog attributes. A rule can target a specific query or category, or apply globally across all searches.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

For priority behavior and configuration guidelines, see [Merchandising Rule Components in Agentic Commerce Search](https://help.salesforce.com/s/articleView?id=cc.b2c_acs_how_rules_work.htm&release=264.0.0&type=5 "Use this reference to look up conditions, actions, priority behavior, and configuration guidelines for merchandising rules in Agentic Commerce Search for B2C Commerce.").

1. Click App Launcher, then select **Merchant Tools** | **Agentic Commerce Search** | **Merchandising Rules**.
    
    Alternatively, click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Agentic Commerce Search**.
2. From the upper-right dropdown menu, select **Rules**.
3. Click **Create Rule** and enter the rule's settings.
    1. For **Rule Scope**, select **Regular Rule** or **Global Rule**. A Regular Rule applies to a specific search query or category. A Global Rule applies across all searches.
    2. In **Rule Name**, enter a descriptive name for the rule.
    3. For **Advanced Schedule**, enter **Valid From** and **Valid To** dates to schedule the rule for a specific period.
4. Click **Continue to Conditions** and define the conditions that trigger the rule.
5. In the Actions section, click **+** to add an action, then select the action type that matches your goal.
6. For an **Attribute Boost** or **Attribute Bury** action, select the locale or **Apply to All Locales**. The action applies only to the locale that you select, unless you select **Apply to All Locales**. For a description of each action type, see [Merchandising Rule Action Types in Agentic Commerce Search](https://help.salesforce.com/s/articleView?id=cc.b2c_acs_rule_action_types.htm&release=264.0.0&type=5 "Select the right action type for your merchandising rules in Agentic Commerce Search for B2C Commerce. Each action type controls a different aspect of how products rank or appear in results.").
7. Click **Preview & Save**. Validate the results in the preview panel and on your live storefront.
    
    After you save a rule, review its priority relative to other active rules. When two rules match, the rule with the higher priority value applies. For example, set a rule for "red shirt" higher than a rule for "shirt." See [Resolve Rule Conflicts in Agentic Commerce Search](https://help.salesforce.com/s/articleView?id=cc.b2c_acs_resolve_conflicts.htm&release=264.0.0&type=5 "In Agentic Commerce Search for B2C Commerce, conflicts occur when two or more merchandising rules match the same query or category with competing actions. Adjust the rule priority to control which rule takes effect when conditions overlap.").
8. On the rules list, turn on the rule. The control is **Enabled**. Only turned on rules apply. If you didn't schedule a start date, then the rule becomes active when you turn it on.