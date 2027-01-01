---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 79926c47a5bb9771bb7d934d6095254e15b68d06886ec3e98089c57f2cfb8a90
title: Configure Identity Resolution Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_qs_configure_identity_resolution_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_qs_configure_identity_resolution_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 82736ae6999ab3355ca71cd2e600e90575bb2e8b10816db7042498aab4c0a078
description: Identity resolution is a critical step to organizing and unifying your data. Usually, when your data originates from many systems, it’s modeled and labeled differently in each place. Identity resolution rulesets define the relationships among data model objects (DMOs) and their fields. After you configure these rules, Data 360 can organize related and duplicate data into unified individual records that marketers can use for cross-channel personalization.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Configure Identity Resolution Rules

Identity resolution is a critical step to organizing and unifying your data. Usually, when your data originates from many systems, it’s modeled and labeled differently in each place. Identity resolution rulesets define the relationships among data model objects (DMOs) and their fields. After you configure these rules, Data 360 can organize related and duplicate data into unified individual records that marketers can use for cross-channel personalization.

- **[Configure a Custom Ruleset](https://help.salesforce.com/s/articleView?id=mktg.persnl_qs_configure_a_custom_ruleset.htm&release=264.0.0&type=5)**  
    You can manually configure a custom ruleset for the Individual or Unified Individual object. A custom ruleset creates unified records that meet your specific business needs and specifications.
- **[Add Recommended Rules to Your Identity Resolution Ruleset](https://help.salesforce.com/s/articleView?id=mktg.persnl_qs_add_recommended_rules_to_ir_ruleset.htm&release=264.0.0&type=5)**  
    To get the most out of Identity Resolution, we recommend adding two custom rules to the Individual object ruleset. First, add a rule to match exact values when a lead converts to a contact. If you use web tracking on Marketing Cloud Next landing pages or a connected external site, add a rule that attributes activity to the correct unified individual.

#### See Also

- [_Salesforce Help:_ Configure Identity Resolution Rulesets for Marketing Cloud Next](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_data_identity_resolution.htm&language=en_US)