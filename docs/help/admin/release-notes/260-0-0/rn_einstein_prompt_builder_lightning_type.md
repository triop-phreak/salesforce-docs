---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c540e3e7f17bb57b1cfcae08f7b120938f464cff619571ee5a82b6cf692c43df
title: Structure Prompt Template Output with Custom Lightning Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_einstein_prompt_builder_lightning_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_einstein_prompt_builder_lightning_type.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e2a1e65b7adcfe152b37b5f2a27e07323e8cdb69efa3ed52a8142891d3992cff
description: Define structured, predictable prompt responses by using custom Lightning types to control output fields and data types.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Structure Prompt Template Output with Custom Lightning Types

Define structured, predictable prompt responses by using custom Lightning types to control output fields and data types.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, and Unlimited editions with the Einstein for Platform, or Einstein/Agentforce add-ons.

**When:** This feature is available starting the week of January 5, 2026.

**Why:** Previously, configuring JSON responses without an output schema relied solely on prompt instructions. Defining a custom schema guarantees that the output matches the required format, enabling reliable integration with automated systems.

**How:** In Template Settings, select a response format. Create a custom Lightning type in the builder if the one you need doesn’t exist. You can review the generated response in the selected format by clicking Save & Preview.

**Who:** Available to users with the **Prompt Template Manager** permission set.

#### See Also

- [_Salesforce Help_: Build and Manage Lightning Types for Prompt Templates](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_build_manage_lt.htm&language=en_US)