---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4698c6bf0aa86ff90a48e7181499c8c7094a13890e9484553d908c3f3e492885
title: Improve Web Search Results by Using an Additional Search Provider Option
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_einstein_search_provider_option.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_einstein_search_provider_option.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9409109fcd0c3a5936457d31c26d54eadd79a576a50206f6c21dc03799ffef54
description: The Search The Web agent action now supports You.com as a search provider, expanding the available options for processing web search requests. Previously, the provider was specified by using a text input and supported only BrightData and OpenAI. Now, the configuration includes a selection list for selecting the search provider. If the selection list isn't available in the existing configuration, replace the action with a new copy from the asset library.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Improve Web Search Results by Using an Additional Search Provider Option

The Search The Web agent action now supports You.com as a search provider, expanding the available options for processing web search requests. Previously, the provider was specified by using a text input and supported only BrightData and OpenAI. Now, the configuration includes a selection list for selecting the search provider. If the selection list isn't available in the existing configuration, replace the action with a new copy from the asset library.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer Editions with Foundations or Agentforce 1 Editions.

**When:** This change is available starting from April 7, 2026.

**How:** In Agentforce Builder, open the Search The Web agent action and click **Edit Action**. In the Inputs section, locate the **Configuration Value** under Search Provider, and select a search provider from the dropdown.

![Search Provider selection list showing OpenAI, You.com, and BrightData, with You.com selected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/search_provider_you.com.png)

#### See Also

- [_Salesforce Help_: Set the Search Provider for Search The Web Action](https://help.salesforce.com/s/articleView?id=ai.copilot_set_search_provider_for_web_search_action.htm&language=en_US)