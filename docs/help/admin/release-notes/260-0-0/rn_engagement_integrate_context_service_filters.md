---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: be26c6d27819d8959c7cf1ef53a19c8d0a183b6526cfd604a2fe8b8270417ed9
title: Optimize Sorting and Filtering of Prompt Data with Context Service
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_engagement_integrate_context_service_filters.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_engagement_integrate_context_service_filters.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b65317db210b4e7902ca9be826decdd8297539191232a2c42cc3511edb06e16e
description: Improve the reliability of AI-generated summary ranking and prioritization. Use Context Service design time filters to ensure consistent results for your context-driven prompts. Get reliable results by removing the need for the Large Language Model (LLM) to handle sorting and filtering.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Optimize Sorting and Filtering of Prompt Data with Context Service

Improve the reliability of AI-generated summary ranking and prioritization. Use Context Service design time filters to ensure consistent results for your context-driven prompts. Get reliable results by removing the need for the Large Language Model (LLM) to handle sorting and filtering.

**Where:** This change applies to Lightning Experience in Starter, Professional, Enterprise, Unlimited, and Developer editions where Context Service is enabled.

**Who:** To use this feature, users need the Context Service Admin permission set or the Context Service Runtime User permission set.

**How:** In Setup open a prompt template in Prompt Builder and select Resource. From Resources, select **Context Service**, **Configure Context Service**, and then click **Default Context Data Provider**. Enter the context definition details and the filter API name.