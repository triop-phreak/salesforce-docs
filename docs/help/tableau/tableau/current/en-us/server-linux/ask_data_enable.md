---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8809841ed4a3ddd4022f408266ac8524b864354b319012173e56974a8725b2fe
title: Disable or Enable Ask Data for a Site
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/ask_data_enable.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/ask_data_enable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d3027e31b3db2a7f541b2b9c0294c0729917dc135063f8d4091524ddbc367e86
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

**Note:** Beginning with version 2019.4.5, Tableau Server administrators can configure whether or not Ask Data is enabled by default.