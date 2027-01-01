---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 91a8e6e7f4cdb453c13611117fb4cdf7202ebfa87e0633918094e6e89255108c
title: Integrate Salesforce Knowledge with Omniscript (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_integrate_salesforce_knowledge_with_omniscript.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_integrate_salesforce_knowledge_with_omniscript.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1aabaf2fd4a231b338f9f6e26ca308b80ae427c9800f0966f11478da834346c1
description: For the managed package runtime, enable users to search and view Salesforce Knowledge Articles when using an Omniscript. Configure Omniscript Knowledge Options to search for articles based on static values and dynamic inputs from Omniscript fields, or a query from a simple search bar.
products:
  - Omnistudio
release: "264"
---
# Integrate Salesforce Knowledge with Omniscript (Managed Package)

For the managed package runtime, enable users to search and view Salesforce Knowledge Articles when using an Omniscript. Configure Omniscript Knowledge Options to search for articles based on static values and dynamic inputs from Omniscript fields, or a query from a simple search bar.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

For each set of search criteria for knowledge articles, the maximum number of results displayed is 2000 records. Salesforce set this limit for SOSL queries.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_important.png)

Important

Your organization must have [Salesforce Knowledge](https://help.salesforce.com/apex/HTViewHelpDoc?id=knowledge_setup.htm&language=en_US) enabled to use this feature.

From the Omniscript Designer Preview, you can open the article in a new browser tab.

**Simple Search Bar**

![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/salesforce_knowledge_omniscript.png)

- **[Set Up Omniscript to Work with Salesforce Knowledge (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_setup_omniscript_to_work_with_salesforce_knowledge.htm&release=264.0.0&type=5)**  
    For the managed package runtime, to let users search and view Salesforce Knowledge articles in an Omniscript, integrate Salesforce Knowledge into the Omniscript. Omniscript also supports querying Lightning Knowledge.
- **[Configure Knowledge for Individual Steps in the Omniscript (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_configure_knowledge_for_individual_steps_in_the_omniscript.htm&release=264.0.0&type=5)**  
    For the managed package runtime, after the initial configuration to set up your Omniscript to work with Salesforce Knowledge, integrate Knowledge in your Omniscript Steps. Configure options on each step to enable Knowledge and filter results.
- **[Open Knowledge Base Articles Outside an Omniscript (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_open_knowledge_base_articles_outside_an_omniscript.htm&release=264.0.0&type=5)**  
    For the managed package runtime, beginning with Vlocity Insurance and Health Winter '20 and Vlocity CME Winter '20, launch Knowledge base articles outside of an Omniscript using the Vlocity Omniscript Knowledge Base component in a Community or Lightning page.
- **[Knowledge Options Properties Reference (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_knowledge_options_properties_reference.htm&release=264.0.0&type=5)**  
    For the managed package runtime, Knowledge Options properties are configurable from the Setup and Properties panels in the Omniscript Designer. Enable Knowledge in your Omniscript to allow users to view and search for articles from your Salesforce Knowledge articles.