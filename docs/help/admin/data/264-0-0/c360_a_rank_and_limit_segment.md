---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a7b04aa9e79d5e1f4326273cb59ee83057a2663cebfbc2e96476f351722abdb2
title: Group, Rank, and Limit Segment Audience
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_rank_and_limit_segment.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_rank_and_limit_segment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 964e5511b3e490c19fcbb4937211ed7144ead314888b94910106ffd81cf5a98d
description: The grouping, ranking, and limiting rules in Data 360 Segmentation adds advanced, multi-level filtering to the segment builder. After your standard filters are applied, you can use sequential logic to group, rank, and limit your segment population, creating more structured and balanced audiences.
products:
  - Data 360
release: "264"
---
# Group, Rank, and Limit Segment Audience

The grouping, ranking, and limiting rules in Data 360 Segmentation adds advanced, multi-level filtering to the segment builder. After your standard filters are applied, you can use sequential logic to group, rank, and limit your segment population, creating more structured and balanced audiences.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

The grouping, ranking, and limiting rules provide these advanced filtering options:

- Group Data: Bundles records together based on a shared attribute (for example, grouping all contacts that belong to the same Account ID).
- Sort Data (Rank): Orders the records within each group based on a specific attribute, such as sorting accounts by a Fit Score in descending order.
- Limit Data: Restricts the number of records selected from each ranked group (for example, keeping only the top 10 accounts).

For example, you can:

- Rank accounts within a region and target the top three accounts per region.
- Within each shortlisted account, rank contacts by authority level and target the top three contacts per account.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note Ranking and limiting rules apply only within the qualified profiles that pass the include and exclude conditions. They don’t perform global ranking across the entire dataset.

## Considerations

- Grouping, ranking, and limiting is available for segments based on Profile DMOs and Engagement DMOs. When building rules, you can only use direct attributes and aggregatable calculated insights. Ranking and Limiting aren’t supported for related attributes.
- A segment that uses grouping, ranking, and limiting rules can be nested inside another segment only in Last Membership mode. The Segment Criteria option isn’t available for these segments. Grouping, ranking, and limiting is not supported for DBT, realtime, or dynamic segments; for waterfall segments, these rules can only be applied to child segments; and segments using these rules don’t qualify for approximate count.
- Include a limit rule in each ruleset (or container). You can create a ruleset with a limit rule by itself, or combine it with one or more sort and group rules.
- A maximum of three group rules and three sort rules are allowed within a single ruleset.
- To preserve the filtering logic, you can delete only the last ruleset in a sequence. You can add a new ruleset only if the preceding container includes a Group By rule.
- Records filtered out by these rules are added to the 'Excluded Population' count for your segment
- When you add an attribute to a ruleset, Data 360 determines the relationship path back to your main segment-on entity (for example, Individual or Account Contact). Sometimes, there can be multiple relationship paths to the same data. For consistency, you only select a container path once per object within a ruleset. This path is then automatically reused for any other attributes you add from that same object.

- **[Refine Segments with Grouping, Ranking, and Limiting](https://help.salesforce.com/s/articleView?id=data.c360_a_apply_grl_rules_segment.htm&release=264.0.0&type=5)**  
    In Data 360 Segmentation, after setting your initial criteria in the Include and Exclude tabs, go to the Rank and Limit tab to further refine your segment. The first container is automatically created and locked to your segment's primary entity. This container defines your innermost filtering rule.