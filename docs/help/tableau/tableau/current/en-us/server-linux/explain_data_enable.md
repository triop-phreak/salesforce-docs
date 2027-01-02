---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 81e4d957bd20802573554e3cc3989b0e3444cc8b4023db3ae6f72fb6e72774e2
title: Disable or Enable Explain Data for a Site
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/explain_data_enable.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/explain_data_enable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 05c6a0f13cbb3187c45688c16d8a741a0d7235e9034f9b97c3a6128ecd7fc0a8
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
    
    - In the Availability of Data Guide section, select Show. For more information about Data Guide, see [Explore Dashboards with Data Guide](https://help.tableau.com/current/server-linux/en-us/data_guide.htm).