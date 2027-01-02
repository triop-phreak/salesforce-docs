---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8609704ba11dc99ca8d3a973819925530c9a52d10e6c555131e42db827801e86
title: Disable or Enable Explain Data for a Site
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/pro/desktop/explain_data_enable.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-us/explain_data_enable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c7b5e461f466974592345312be697a35c988c23a4387703029f9880219fef27f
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
    
    - In the Availability of Data Guide section, select Show. For more information about Data Guide, see [Explore Dashboards with Data Guide](https://help.tableau.com/current/pro/desktop/en-us/data_guide.htm).