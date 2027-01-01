---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 76da4c8ca2baf8e8b0fdb908a4130ae032042944da898ad9d7ac78aee8296a16
title: Create Industry-Specific Promotions with Decision Tables and Custom Eligibility Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_gpm_decision_table_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_gpm_decision_table_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6bd3c83f629f27d5ab275f93232b5213465c2f45df74bddef62027c0008ff61b
description: Create promotions based on your brand-specific parameters to configure and evaluate rules in bulk. Instead of using predefined retail templates, use decision tables to define custom business logic with multiple input conditions and automatically apply the appropriate rewards.
products:
  - Cross Cloud
release: "264"
---
# Create Industry-Specific Promotions with Decision Tables and Custom Eligibility Rules

Create promotions based on your brand-specific parameters to configure and evaluate rules in bulk. Instead of using predefined retail templates, use decision tables to define custom business logic with multiple input conditions and automatically apply the appropriate rewards.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited and Developer editions where Global Promotions Management is enabled.

**How:** To set up a Decision Table-based custom promotion template, create a Decision Table and select **Global Promotions Management** as the Application Usage. Define the evaluation and reward outputs for each condition. Then create a custom promotion template based on that Decision Table, by selecting **Decision Table-Based Promotion** template. At runtime, the decision table evaluates the rules and passes matching output values at the cart or product level to Global Promotions Management for promotion application.