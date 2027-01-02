---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5d7ed5c5449bcbe7b9caa69d9656415a0e5cc5c4fac8c258e6157f41de33998e
title: Disable or Enable Explain Data for a Site
collection: tableau
version: next
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/next/en-gb/server-linux/explain_data_enable.md
canonical_url: https://help.tableau.com/v0.0/server-linux/en-gb/explain_data_enable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 08d91a5a9a58da733d7aebe636db54901f77915fb63c0fdc73b9ffc19ecdbf0d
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
    
    - In the Availability of Data Guide section, select Show. For more information about Data Guide, see [Explore Dashboards with Data Guide](https://help.tableau.com/v0.0/server-linux/en-gb/data_guide.htm).