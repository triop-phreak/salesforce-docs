---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2faa67f7852edf40bafe8a666e058ed54886ee265861af0cedca72d5dfed9d77
title: Disable or Enable Explain Data for a Site
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/server/explain_data_enable.md
canonical_url: https://help.tableau.com/v0.0/server/en-us/explain_data_enable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: faca39f155b0221cd690e72ae2a665a38a48a031bf0ddbfaed341aa7b1ee2076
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
    
    - In the Availability of Data Guide section, select Show. For more information about Data Guide, see [Explore Dashboards with Data Guide](https://help.tableau.com/v0.0/server/en-us/data_guide.htm).