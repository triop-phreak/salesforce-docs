---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ebec3d26658d2d6a1c26a826036f6a9d8781fe572abafcf8073eeb3afe4d599e
title: Disable or Enable Explain Data for a Site
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server-linux/explain_data_enable.md
canonical_url: https://help.tableau.com/current/server-linux/en-gb/explain_data_enable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b24375f798abacd9ef04d4d4d11a3497b6513ba45a9555fcfdc3b7650b2a9470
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
    
    - In the Availability of Data Guide section, select Show. For more information about Data Guide, see [Explore Dashboards with Data Guide](https://help.tableau.com/current/server-linux/en-gb/data_guide.htm).