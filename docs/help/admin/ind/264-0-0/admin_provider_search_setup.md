---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6c89452b567dfa15365de54e97bf6006be7020880b4b6a550d0ac25f81357a3a
title: Set Up Provider Search in Health Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_provider_search_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_provider_search_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f12569ebf404a6553402afdd9401d4eec77c4b7a35d7dfe1ec353221e3430092
description: To set up Provider Search, first ensure your data is ready. Then you can give users access to the right fields and enable the necessary features in Setup. After that you can configure your users’ search experience.
products:
  - Health
release: "264"
---
# Set Up Provider Search in Health Cloud

To set up Provider Search, first ensure your data is ready. Then you can give users access to the right fields and enable the necessary features in Setup. After that you can configure your users’ search experience.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note If you're following these steps to set up Provider Search in Life Sciences Cloud, make sure you enable Site Management in your org first. To learn more, see [Enable Site Management](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_site_management_enable.htm&language=en_US).

- **[Enable Data Pipelines for Provider Search](https://help.salesforce.com/s/articleView?id=ind.admin_provider_search_prepare_to_enable_provider_search.htm&release=264.0.0&type=5)**  
    Provider Search uses the Data Processing Engine to transform data from your provider and facility records to a searchable object. Assign the Data Pipelines Base User permission set to the Health Cloud user enabling Provider Search, and then enable Data Pipelines.
- **[Enable Provider Search](https://help.salesforce.com/s/articleView?id=ind.admin_enable_provider_search.htm&release=264.0.0&type=5)**  
    Give internal users and Experience Cloud site users access to Provider Search. Follow guided setup steps that walk you through setting up facilities and practitioners, configuring Criteria-Based Search and Filter, and enabling optional features.
- **[Set Up Data for Provider Search](https://help.salesforce.com/s/articleView?id=ind.admin_create_provider_search_data.htm&release=264.0.0&type=5)**  
    Create records for practitioners and facilities that contain the basic information your users need in provider search results.
- **[Synchronize Provider Search Data Manually](https://help.salesforce.com/s/articleView?id=ind.admin_provider_search_data_sync.htm&release=264.0.0&type=5)**  
    The standard Data Processing Engine (DPE) definition automatically updates the Care Provider Searchable Field records used for Provider Search one time per day. If you’re testing your setup and don’t want to wait for the automatic data sync, use the on-demand manual data sync.
- **[Standard Fields Used in Provider Search](https://help.salesforce.com/s/articleView?id=ind.admin_map_provider_search_data.htm&release=264.0.0&type=5)**  
    The Care Provider Searchable Field object stores data from the Healthcare Provider and Healthcare Practitioner Facility objects. It improves the speed and scalability of allowing users to search for providers.
- **[Configure Provider Search for Users](https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_search_configure.htm&release=264.0.0&type=5)**  
    Add the Provider Search Lightning component to record pages and configure search actions so users can easily copy and create a report of search results.
- **[Configure Provider Search with Criteria-Based Search and Filter](https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_search_criteria_based.htm&release=264.0.0&type=5)**  
    By using Provider Search with Criteria-Based Search and Filter, you can configure custom search criteria, search result filters, and the search result display. You can also customize search result actions. Users can search across a richer set of data and then copy records, create a report, and initiate a referral flow directly from search results.
- **[Control Provider Search Data with Custom Data Transformations](https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_search_data_processing_engine.htm&release=264.0.0&type=5)**  
    You can refine the searchable data used for Provider Search by configuring a custom Data Processing Engine (DPE) definition tailored to your business needs. For example, build a DPE definition that generates searchable data only for healthcare facilities, not healthcare practitioners. Your custom DPE definition can sync data to Care Provider Searchable Field records or to custom searchable object records.