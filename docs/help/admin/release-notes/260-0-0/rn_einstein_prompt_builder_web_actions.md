---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c6c6d74609d3b6fbfbe944fba844a42cdae0bc8ef2f0f0c24f6bc698cd80ece5
title: Ground Prompts with Live Web Data with Web Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_einstein_prompt_builder_web_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_einstein_prompt_builder_web_actions.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 29424d5e3bf5ac614e6c14803f627aaa82798417efa394fef1dbd4526dd1202d
description: Bring real-time web data into your prompts with Web Action in Prompt Builder. Get live information from external sources, control where results come from, and include citations to verify responses.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Ground Prompts with Live Web Data with Web Actions

Bring real-time web data into your prompts with Web Action in Prompt Builder. Get live information from external sources, control where results come from, and include citations to verify responses.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, and Unlimited editions with Einstein for Platform, or Einstein or Agentforce for Sales or Service add-on, or Agentforce Foundations.

**When:** This feature is available starting the week of April 6, 2026.

**Why:** Previously, Prompt Builder relied on Salesforce data. It limited access to external and frequently changing information such as market trends, industry news, and competitor insights. This update enables you to incorporate live web data into prompts, giving relevant and current responses with citations.

**How:** In Prompt Builder, in Template Settings add a Web Action and create a search query, select a search provider, and optionally specify domains to control where results originate from. When the prompt runs, Prompt Builder gets live web data and incorporates it into the generated response. The output includes citations with links to the original sources so you can verify where the information came from.