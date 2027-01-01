---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3fed32894e3e0aa885e0dd930a295b9fbd53524a370b1dae8188901fa52e36f2
title: Configure Non-Standard Activity Setup with Agentic Recipes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_retail_configure_non_standard_activity_with_agentic_recipes.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_retail_configure_non_standard_activity_with_agentic_recipes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7d482a2b47133763093e9a927b134f8bcbaf68c56db1799a2f90052878134e80
description: Use a guided Setup Operation Recipe (SOR) to configure non-standard activity through an interactive experience. Define visit specifications, create activity templates and their questions, and create non-standard activities that reuse template questions and include activity-specific questions. Enable assortments and scope accounts to non-standard activities, and automatically generate assessment tasks from activities and visits. The recipe reduces repetitive setup and configuration errors.
products:
  - Cross Cloud
release: "264"
---
# Configure Non-Standard Activity Setup with Agentic Recipes

Use a guided Setup Operation Recipe (SOR) to configure non-standard activity through an interactive experience. Define visit specifications, create activity templates and their questions, and create non-standard activities that reuse template questions and include activity-specific questions. Enable assortments and scope accounts to non-standard activities, and automatically generate assessment tasks from activities and visits. The recipe reduces repetitive setup and configuration errors.

**Where:** This change applies to Lightning Experience in Unlimited, Enterprise, and Agentforce 1 editions with Consumer Goods Cloud (on-platform) enabled.

**How:** Configure the Salesforce Headless 360 MCP server and connect your agent client to the target org. Run the setup prompt with the parent SOR ID, and follow the interactive guidance. After creating the retail execution configuration, the recipe validates that visits contain all configured activities and questions.