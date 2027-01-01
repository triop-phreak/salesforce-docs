---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 425a8c168aa6b89b689e05d3b5dc2f5958db2b86a2273250c7336e4d7d9c4561
title: Improve Web Search Results By Using Allowed Domains
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_einstein_domain_restriction.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_einstein_domain_restriction.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b29872c9efb924f9007a44c3dcdef1d44ec7b2cc273432fce020f0bb8b8093de
description: The Search The Web agent action now supports specifying allowed domains to filter web search results. You can enter up to 10 allowed domains to limit search results to approved websites. Allowed domains are configured per action and don’t affect Trusted URLs defined in Salesforce Setup. If no domains are specified, web searches follow the default provider behavior and are not restricted by domain. For existing agents, admins must re-add the Search The Web agent action in the Agentforce Builder to access the allowed domains setting.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Improve Web Search Results By Using Allowed Domains

The Search The Web agent action now supports specifying allowed domains to filter web search results. You can enter up to 10 allowed domains to limit search results to approved websites. Allowed domains are configured per action and don’t affect Trusted URLs defined in Salesforce Setup. If no domains are specified, web searches follow the default provider behavior and are not restricted by domain. For existing agents, admins must re-add the Search The Web agent action in the Agentforce Builder to access the allowed domains setting.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer Editions with Foundations or Agentforce 1 Editions.

**When:** This change is available starting from February 17, 2026.

**How:** In Agentforce Builder, open the Search The Web agent action and click **Edit Action**. In the Inputs section, locate the **Allowed Domains**, and enter up to 10 comma-separated domains.

![Configuration Input field in Allowed Domains showing example entries, including salesforce.com, yahoo.com, investors.salesforce.com, and finance.yahoo.com/articleName.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/allowed_domains.png)

#### See Also

- [_Salesforce Help_: Customize Allowed Domains for the Search The Web Agent Action](https://help.salesforce.com/s/articleView?id=ai.copilot_customize_allowed_domains.htm&language=en_US)