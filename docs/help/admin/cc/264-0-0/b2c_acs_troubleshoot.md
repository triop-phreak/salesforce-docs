---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9a65919dd94e631199adf00448e702b3a9708ac1c56eb32c865a64b5e31bd534
title: Troubleshoot Agentic Commerce Search
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_acs_troubleshoot.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_acs_troubleshoot.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5630215984682ed5841dacdbdfe113f549be38d9bf9805ad2c2603f6e0e88a84
description: Diagnose and resolve common issues with search results and merchandising rules in Agentic Commerce Search for B2C Commerce. Stale results usually indicate an index lag. Rule issues usually trace back to schedule or scope mismatches.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Troubleshoot Agentic Commerce Search

Diagnose and resolve common issues with search results and merchandising rules in Agentic Commerce Search for B2C Commerce. Stale results usually indicate an index lag. Rule issues usually trace back to schedule or scope mismatches.

## Stale or Incorrect Search Results

Stale or incorrect search results can indicate a catalog index lag, an active rule that affects product visibility, or a storefront implementation issue.

1. Check the catalog index. Changes in Business Manager take effect in Agentic Commerce Search after the catalog export job runs and Agentic Commerce Search processes the new export. Visibility changes don't take effect in real time. If a product change in Business Manager doesn't appear in the search results, confirm that the catalog export ran after you made the change.
2. Confirm that the product exists in the catalog and check its visibility settings.
    
    - **Online flag and Searchable flag**: By default, a product is visible if either flag is true. To hide a product completely, set both flags to false.
    - **Online From and Online To dates**: Outside the configured date window, Agentic Commerce Search treats the product as offline even if you set the online flag to true.
    - **Searchable-if-unavailable flag**: When inventory reaches zero, Agentic Commerce Search hides the product by default. To keep the product visible in search when out of stock, for example, for back-orderable or coming-soon items, set this flag to true.
    - **Cascading behavior**: If you set a parent product offline, Agentic Commerce Search hides the parent product and all its variants. If you set a product set offline, Agentic Commerce Search hides the set and all its members. If you set any component of a bundle offline, Agentic Commerce Search hides the entire bundle.
3. Check whether an active rule affects the product's position or visibility. In the Rules Dashboard, filter for rules that match the affected query or category. Look for any rule that excludes, pins, or demotes the product unexpectedly.
4. If refinement filters don't appear as expected on a category browse page, confirm that the catalog attribute is filterable. Verify the facet type's accuracy: value-type for discrete values, such as brand, color, or size, and threshold-type for numeric ranges such as price. Check attribute values for consistency.
5. Use the Rules Dashboard preview panel to test the query and confirm what Agentic Commerce Search returns. Access the preview panel during rule setup or from any existing rule in the Rules Dashboard.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_tip.png)
    
    Tip Visual Merchandiser also provides a real-time product grid for a specific query or category. To confirm what shoppers see, open [Visual Merchandiser](https://help.salesforce.com/s/articleView?id=cc.b2c_acs_visual_merchandiser.htm&release=264.0.0&type=5 "The Visual Merchandiser in Agentic Commerce Search for B2C Commerce shows a live product grid for a specific query or category. Use it to pin, arrange, or hide products in a result set without writing a merchandising rule.") and enter the affected query.
    
    ![The Preview panel in the Rules Dashboard showing a sample query entered and the result set shown](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_acs_preview_rule.png)
6. If the product appears in preview but not on the live storefront, the storefront implementation is the issue. Check your connector and catalog configuration first. If the issue persists, contact your storefront developer.

## Merchandising Rule Doesn't Behave as Expected

Rule issues typically trace back to an incorrect schedule, a condition mismatch, or a higher-priority rule that overrides the expected behavior.

1. In the Rules Dashboard, confirm that the rule is active.
2. Confirm the rule's scheduled dates. If the rule has a start or end date, verify that today's date falls within the active window.
3. Confirm that the rule's conditions match the query or category that you’re testing. For example, the rule with the condition query equals "mascara" doesn’t apply to the query "brown mascara."
4. Check for higher-priority rules that override this rule. Filter the Rules Dashboard by the query or category context and sort by **Priority**. A rule with a higher priority value takes precedence.
5. Check the **Conflicts** count in the Rules Dashboard, and resolve flagged conflicts. See [Merchandising Rules in Agentic Commerce Search](https://help.salesforce.com/s/articleView?id=cc.b2c_acs_merchandising_rules.htm&release=264.0.0&type=5 "Merchandising rules give you control over specific search results in Agentic Commerce Search for B2C Commerce without replacing AI-driven ranking. Apply them to express business priorities the AI model doesn't address on its own, such as contractual placements, seasonal promotions, or sitewide catalog policies.").
6. If the rule change appears in search results but hasn't yet affected your analytics metrics, wait 24–48 hours before evaluating the impact. Rule changes take effect in search results immediately. However, the effects on analytics data don’t appear until shoppers interact with the updated results and Salesforce Analytics refreshes.
7. Use the preview panel to simulate the rule against the target query and confirm whether it applies. To open the preview panel, click the three dots next to a rule in the Rules Dashboard. The preview panel can also help diagnose caching issues that affect rule behavior.

If none of the previous steps resolve the issue, contact Salesforce Support.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_tip.png)

Tip

Agentic Commerce Search includes a built-in circuit breaker. If the Agentic Commerce Search service times out or degrades, your storefront falls back to B2C Commerce native product search. Shoppers continue to see results during the fallback period. When the service recovers, AI-powered results resume.

## Sort Options Differ on Category Pages and Search Results

When Agentic Commerce Search is on, category pages and keyword search results use different sort options.

1. To change the sort options on category pages, edit your sorting rules in Business Manager. See [Create Sorting Rules](https://help.salesforce.com/s/articleView?id=cc.b2c_creating_sorting_rules.htm&type=5&language=en_US).
2. To change the sort options on keyword search results, edit the sort options in Agentic Commerce Search. See [Configure Shopper Sort Options for Agentic Commerce Search](https://help.salesforce.com/s/articleView?id=cc.b2c_acs_configure_sort_options.htm&release=264.0.0&type=5 "Customize the sort options that shoppers see in search results when Agentic Commerce Search is on, including display names and sort order. Category pages use your B2C Commerce sort rules.").