---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6c5ab28c386075e621e37f7fb3366254ab9ae5e64e6f783767d247ac0f7e6843
title: Disable or Enable Explain Data for a Site
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/online/explain_data_enable.md
canonical_url: https://help.tableau.com/current/online/en-gb/explain_data_enable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c4dd43aba3a60904301efc67ee6db7e65097d3956d918dae12ba9312689a27ce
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
    
    - In the Availability of Data Guide section, select Show. For more information about Data Guide, see [Explore Dashboards with Data Guide](https://help.tableau.com/current/online/en-gb/data_guide.htm).