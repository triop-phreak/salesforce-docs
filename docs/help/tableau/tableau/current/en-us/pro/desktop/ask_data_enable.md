---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 511f6013e9706d05ad84021564d7442b5b8b636ce5e499c6576f80c36c3ba564
title: Disable or Enable Ask Data for a Site
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/pro/desktop/ask_data_enable.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-us/ask_data_enable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d771db24703ffe8529756e308822085ea7ba6977548e9ce8aa954334399c5323
description: Important changes for Ask Data and Metrics
products:
  - Tableau Server
  - Tableau Cloud
---
[Skip to main content](#main-content)

# Disable or Enable Ask Data for a Site

**Important changes for Ask Data and Metrics**

Tableau's Ask Data and Metrics features were retired in Tableau Cloud in February 2024 and in Tableau Server version 2024.2. With advances in natural language technologies, we're developing an improved interface that will make it easier to ask questions of your data and stay on top of changes. For more information, see [How Tableau AI and Tableau Pulse are reimagining the data experience.](https://www.tableau.com/blog/tableau-pulse-and-tableau-gpt)

Ask Data is enabled for sites by default, but Tableau administrators may disable it.

1. Go to the General site settings.
2. (Tableau Server only) In the Web Authoring section, select Let users edit workbooks in their browser.
3. In the Availability of Ask Data section, choose from these options:
    
    - Enabled enables creation of Ask Data lenses for all published data sources.
    - Disabled hides Ask Data throughout the site, while preserving information about previously created lenses so they can be restored if Ask Data is re-enabled.