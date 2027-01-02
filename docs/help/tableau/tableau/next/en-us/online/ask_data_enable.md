---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d80be2059e708b19efaa7d8427ec807ba139241a07322ff3c6d4b62b3a291f56
title: Disable or Enable Ask Data for a Site
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/online/ask_data_enable.md
canonical_url: https://help.tableau.com/v0.0/online/en-us/ask_data_enable.htm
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