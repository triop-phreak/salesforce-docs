---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a61c31fcdf16b9b27446c21c613367269d8d382aeb725a48be3e9b0c364f597b
title: Recommended Match Rules for Identity Resolution
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/d360_a_identity_resolution_recommended_match_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.d360_a_identity_resolution_recommended_match_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a19cd482811d3f132e9b3290427eacc67ab39aea5ad240f30877b4f8ac4edc2d
description: When you create an identity resolution ruleset, Data 360 recommends match rules. Select a precision level that fits your data quality and risk tolerance.
products:
  - Data 360
release: "264"
---
# Recommended Match Rules for Identity Resolution

When you create an identity resolution ruleset, Data 360 recommends match rules. Select a precision level that fits your data quality and risk tolerance.

When you configure match rules for a ruleset that has none, Data 360 evaluates your data and recommends rules for the precision level that you select. Review the recommendations, edit or delete rules, add your own rules, and save your changes. If a ruleset already has match rules, Data 360 shows the standard starter rules instead. To build every rule yourself, select **Create Custom Rules**.

## Precision Levels for Match Rules

The precision level determines the match rules that Data 360 recommends. Those rules control how closely two profiles match before Data 360 consolidates them. A higher precision level lowers the risk of incorrect matches but consolidates fewer profiles. Data 360 offers three precision levels.

- Conservative: This level matches only highly similar profiles, for the lowest risk of incorrect matches. Use it when incorrect matches are costly and your source data has high-quality, consistent identifiers.
- Typical: This level matches some name variations, such as nicknames and full names. It balances accuracy and profile consolidation and is recommended for most rulesets.
- Loose: This level consolidates more profiles, even when your source data contains fragmented and partial records. Use it when you prioritize consolidating profiles over avoiding every incorrect match.

For a household ruleset built on another ruleset, Data 360 recommends household-specific rules based on the other ruleset's person and address data.

After you save the match rules, edit them as needed. Data 360 doesn't enforce the precision level after it recommends the initial rules, so your edited rules can differ from the precision level that you selected.