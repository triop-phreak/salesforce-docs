---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a4d7a27084be2d27fbfe780a99f1b5454e80e379b53a94c44e0a65f7d48ed806
title: Refine Web Search Results by Using Excluded Domains
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_agentforce_search_web_excluded_domains.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_agentforce_search_web_excluded_domains.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 63fd86a8cd46136612af284bd9e34b279fcec8afb1db345cf1d6cf29f92b741d
description: Exclude up to 10 domains from Search the Web agent action results to ensure your agents retrieve relevant information. Excluded domains are configured per action and apply regardless of the selected search provider.
products:
  - Cross Cloud
release: "262"
---
# Refine Web Search Results by Using Excluded Domains

Exclude up to 10 domains from Search the Web agent action results to ensure your agents retrieve relevant information. Excluded domains are configured per action and apply regardless of the selected search provider.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer Editions with Foundations or Agentforce 1 Editions.

**When:** This change is available starting the week of July 13, 2026.

**How:** In Agentforce Builder, open the General Web Search subagent and expand the Search the Web action. Next to Excluded Domains, create a variable, and in the Default Value field, enter up to 10 excluded domains as a comma-separated list.

#### See Also

- [_Salesforce Help_: Customize Excluded Domains for the Search the Web Agent Action](https://help.salesforce.com/s/articleView?id=ai.copilot_customize_excluded_domains.htm&type=5&language=en_US)
- [_Salesforce Help_: Create Variables in Agentforce Builder](https://help.salesforce.com/s/articleView?id=ai.agent_builder_variables_create.htm&type=5&language=en_US)