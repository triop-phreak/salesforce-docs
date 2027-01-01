---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3433b7d7b9d704043a1a7b8ee10c95ad001d43ae3db92ff23b0b30f7163fb95a
title: Org Configuration Best Practices
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/technical_requirements_org.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.technical_requirements_org.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0ab3d9934e6259e2c4a89f9ef5b22382966200631b8b2b01ceda9183ff55581b
description: The way your Salesforce org is configured can lead to slow performance.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Org Configuration Best Practices

The way your Salesforce org is configured can lead to slow performance.

Unoptimized Visualforce implementations can impact performance on Visualforce pages. Follow Visualforce best practices outlined in this [developer guide](https://developer.salesforce.com/docs/atlas.en-us.salesforce_visualforce_best_practices.meta/salesforce_visualforce_best_practices/pages_best_practices_perf_optimizations.htm).

Some orgs have Lightning Component debug mode enabled for certain users. Lightning Component debug mode negatively affects performance. Enable debug mode only for users actively debugging Lightning components.

Pages with many fields, inefficient custom components, or complex page configurations, can have long load times. To improve performance, consider simplifying those pages. Try these tips to get started:

- To get recommendations for feature improvement, clean up customizations, reduce complexity, and drive feature adoption, try running Salesforce Optimizer first.
- Use profiles to streamline the number of fields. Configure the page so that only the most relevant fields initially display for the user.
- Break page elements like fields, related lists, and custom components into different tabs. Display the most relevant information on the first tab, and move other information to other tabs. Components outside of the primary tab are rendered on demand, not in the initial page load.
- Move the Details component to a secondary tab, or reduce the number of fields displayed.
- Move the Related Lists component to a secondary tab, or use the Related List (singular) component instead. Try to keep the number of related lists to three or fewer.
- Test and refactor any inefficient custom components. See if you can replace any custom components with Lightning Actions. If you have to use custom components, follow the Lightning component best practices outlined in this [developer blog](https://developer.salesforce.com/blogs/developer-relations/2017/04/lightning-components-performance-best-practices.html).
- Consider using console navigation. Console navigation is a tab-based workspace that can perform faster for certain user flows, particularly in multitasking.

#### See Also

- [_Developer Guide_: Enable Debug Mode for Lightning Components](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/aura_debug_mode.htm)
- [Improve Your Implementation with Salesforce Optimizer](https://help.salesforce.com/s/articleView?id=xcloud.optimizer_introduction.htm&type=5&language=en_US)
- [Salesforce Console in Lightning Experience](https://help.salesforce.com/s/articleView?id=service.console_lex_intro.htm&type=5&language=en_US)