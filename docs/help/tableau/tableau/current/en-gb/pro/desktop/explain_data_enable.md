---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 64b50c5af67b510f9e3822465e5abe8c8e8f3dec6f9d2b04aa7e9d4598079930
title: Disable or Enable Explain Data for a Site
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/pro/desktop/explain_data_enable.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-gb/explain_data_enable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fb4a1a20a180626eadb585c5c8f6af6604e4f0608539f7b1e1c3d96101c64a8b
description: Disable or enable Explain Data availability for a Tableau site.
products:
  - Tableau Server
  - Tableau Cloud
---
[Skip to main content](#main-content)

# Disable or Enable Explain Data for a Site

Explain Data is enabled for sites by default, but Tableau administrators may disable it.

1. Go to the General site settings.
2. (Tableau Server only) In the Web Authoring section, select Let users edit workbooks in their browser.
3. In the Availability of Explain Data section, select from these options:
    
    - Enable lets Creators and Explorers with the appropriate permissions run Explain Data in editing mode. Lets all users with appropriate permissions run Explain Data when it is enabled for viewing mode.
    - Disable prevents all users from running Explain Data or accessing Explain Data settings in workbooks.
4. In Tableau Cloud and Tableau Server 2023.3 or later, to use Explain Data:
    
    - In the Availability of Data Guide section, select Show. For more information about Data Guide, see [Explore Dashboards with Data Guide](https://help.tableau.com/current/pro/desktop/en-gb/data_guide.htm).