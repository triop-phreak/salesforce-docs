---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cfe3ac503457ba96f97a9e1ce0ae7464b76b937062b98ba894ed78b6c5c182ea
title: Flexible Hierarchies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_fsc_flexible_hierarchies_container.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_fsc_flexible_hierarchies_container.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2711f27a9b645a1806912969f68b9651a2a76e24434323c4b4895cf337bb4a59
description: Create consistent flexible hierarchies by defining rules that automatically select and organize matching records, or describe the hierarchy nodes you need in a supported AI coding environment. A headless workflow generates the hierarchy type configuration, including node definitions and relationships.
products:
  - Cross Cloud
release: "264"
---
# Flexible Hierarchies

Create consistent flexible hierarchies by defining rules that automatically select and organize matching records, or describe the hierarchy nodes you need in a supported AI coding environment. A headless workflow generates the hierarchy type configuration, including node definitions and relationships.

- **[Create Flexible Hierarchies with Rules](https://help.salesforce.com/s/articleView?id=release-notes.rn_fsc_flexible_hierarchies_rules.htm&release=264.0.0&type=5)**  
    Reduce manual setup and create consistent flexible hierarchies by defining rules that automatically select and organize matching records. Configure node relationships, filters, and filter logic once, and use the configuration to create hierarchies for multiple eligible root records. Review the generated records in graph or grid view to understand complex business relationships and make informed decisions.
- **[Configure Flexible Hierarchy Rules with Fewer Filter Errors and Matching Graph View Icons](https://help.salesforce.com/s/articleView?id=release-notes.rn_fsc_hierarchy_rule_configuration.htm&release=264.0.0&type=5)**  
    Select picklist filter values from a dropdown and use validation messages to correct invalid filter logic. When you create a hierarchy, the root record selector shows the display fields that you configured for Graph view. The graph view uses the same icon for each object as its Lightning record page.
- **[Order Display Fields and Define Rule Filters with Multi-Select Picklist Fields](https://help.salesforce.com/s/articleView?id=release-notes.rn_fsc_hierarchy_display_filters.htm&release=264.0.0&type=5)**  
    Set the order of display fields in the Flexible Hierarchies Graph view and filter rule-based hierarchies by multi-select picklist fields to match your record selection criteria. Previously, display fields appeared in a fixed order and rules didn't support multi-select picklist fields. Show record details in the order that you choose and select records by multi-select picklist values.
- **[Keep Flexible Hierarchies in Sync Automatically](https://help.salesforce.com/s/articleView?id=release-notes.rn_fsc_flexible_hierarchies_sync.htm&release=264.0.0&type=5)**  
    Automate the maintenance of rule-based flexible hierarchies by using scheduled flows. Because underlying business data changes frequently, rule-based hierarchies can fall out of sync with their defined rules. Instead of manually auditing and updating hierarchies, schedule the prebuilt flows to proactively identify out-of-sync hierarchies and re-run their rules to bring them back into alignment.
- **[Set Up Flexible Hierarchies with a Coding Agent](https://help.salesforce.com/s/articleView?id=release-notes.rn_fsc_flexible_hierarchies_ai_setup.htm&release=264.0.0&type=5)**  
    In a supported AI coding environment, describe the hierarchy nodes you need. A headless workflow then generates the hierarchy type configuration, including node definitions and relationships. Previously, you configured each definition and relationship individually in Setup. Use this workflow to set up hierarchy types for advisory teams, branches, or business units faster.
- **[New Invocable Actions in Flexible Hierarchies](https://help.salesforce.com/s/articleView?id=release-notes.rn_fsc_flexible_hierarchies_invocable_actions.htm&release=264.0.0&type=5)**  
    Use these invocable actions to check whether the specified rule-based flexible hierarchies are synchronized with their rules, and re-run the rule-based hierarchies when required.