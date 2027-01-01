---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 73c0951c13558631b9fdc7267e09004bcd894b140f6cc947eaa7f20b1693c361
title: Default and Custom Match Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_match_rules_criteria.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_match_rules_criteria.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9f3ac10a79fe09c51fb0085e21673ca8c740e3dd918859c0a0312d0ac9e3468c
description: Identity resolution provides out-of-the-box, default match rules for different types of matching. Use custom match rules to resolve use cases that aren’t covered by default rules. Developing balanced, effective sets of match rules across different types of criteria improves consolidation rates for individuals and accounts.
products:
  - Data 360
release: "264"
---
# Default and Custom Match Rules

Identity resolution provides out-of-the-box, default match rules for different types of matching. Use custom match rules to resolve use cases that aren’t covered by default rules. Developing balanced, effective sets of match rules across different types of criteria improves consolidation rates for individuals and accounts.

- **[Match Rules for Accounts](https://help.salesforce.com/s/articleView?id=data.c360_a_identity_resolution_match_rules_accounts.htm&release=264.0.0&type=5)**  
    Identity resolution provides two preconfigured default match rules based on Account Name combined with other common data. Default match rules allow you to quickly select one of the four common match rule configurations. You can combine default and custom rules in a ruleset to create multiple ways for records to match. To get the best results from account matching, we recommend using match rules that match by account name and geographical location. The specific address data you select impacts the quality and precision of your matches.
- **[Match Rules for Individuals](https://help.salesforce.com/s/articleView?id=data.c360_a_identity_resolution_match_rules_individuals.htm&release=264.0.0&type=5)**  
    Identity resolution provides four preconfigured default match rules based on Individual First Name and Individual Last Name combined with other common data. You can combine default and custom rules in a ruleset to create multiple ways for records to match.
- **[Match Rules for Households](https://help.salesforce.com/s/articleView?id=data.c360_a_identity_resolution_match_rules_households.htm&release=264.0.0&type=5)**  
    You can add only one match rule to a ruleset when configuring household matching in Data 360 identity resolution. Each unified household contains one or more individuals. We recommend matching individuals into households based on either last name and address or on party identifier.