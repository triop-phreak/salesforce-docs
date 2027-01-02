---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 39d04b6d30a514c020c0b71f80277d3b7a00af035a96565d0725b3b1754474b5
title: Disable or Enable Ask Data for a Site
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/pro/desktop/ask_data_enable.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-gb/ask_data_enable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2ba463f7b06d7feb4227721833eae6046c2286fcd132138e4a52075ea3b0ce74
description: Important changes for Ask Data and Metrics
products:
  - Tableau Server
  - Tableau Cloud
---
[Skip to main content](#main-content)

# Disable or Enable Ask Data for a Site

**Important changes for Ask Data and Metrics**

Tableau's Ask Data and Metrics features were retired in Tableau Cloud in February 2024 and in Tableau Server version 2024.2. With advances in natural language technologies, we're developing an improved interface that will make it easier to ask questions of your data and stay on top of changes. For more information, see [How Tableau AI and Tableau Pulse are reimagining the data experience.](https://www.tableau.com/en-gb/blog/tableau-pulse-and-tableau-gpt)

Ask Data is enabled for sites by default, but Tableau administrators may disable it.

1. Go to the General site settings.
2. (Tableau Server only) In the Web Authoring section, select Let users edit workbooks in their browser.
3. In the Availability of Ask Data section, choose from these options:
    
    - Enabled enables creation of Ask Data lenses for all published data sources.
    - Disabled hides Ask Data throughout the site, while preserving information about previously created lenses so they can be restored if Ask Data is re-enabled.