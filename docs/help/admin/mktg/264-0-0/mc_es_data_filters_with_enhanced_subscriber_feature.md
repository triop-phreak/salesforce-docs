---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2bfa67852f068e50d869c35251547eaac00e373deea7261fbadff928ac20a4ed
title: Data Filters with Enhanced Subscriber Features in Marketing Cloud Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_es_data_filters_with_enhanced_subscriber_feature.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_es_data_filters_with_enhanced_subscriber_feature.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bef22ea9a927508b2706c502d6625c8416a6b622d21d91bd474f9ea3ee539752
description: A data filter is a group of criteria that segments a subscriber list or data extension. You can segment a subscriber list or data extension using data filters and use the segments during an automation. Data Filters can be used with accounts that have enhanced subscriber features turned on in Email Studio.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Data Filters with Enhanced Subscriber Features in Marketing Cloud Engagement

A data filter is a group of criteria that segments a subscriber list or data extension. You can segment a subscriber list or data extension using data filters and use the segments during an automation. Data Filters can be used with accounts that have enhanced subscriber features turned on in Email Studio.

Refer to Data Filter if your account doesn’t have enhanced subscribers features enabled.

A data filter is a group of criteria that segments a subscriber list or data extension. Use a data filter to apply complex segmentation rules to your subscriber lists or data extensions. Complex segmentation makes it easier for you to precisely target your message to the specific subscriber.

The item in the list being filtered must satisfy the criteria to be included in the segment.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_email-264-0-0-production-enus/d1dd2a58-1d94-4c07-9d6f-d80dc377f3b9/images/icon_example.png)

Example You could use a data filter to get all the subscribers on a list who own a car OR a motorcycle AND live in the state of Indiana OR Ohio. Using the data filter feature requires the understanding of AND and OR logical operators.

When you create a standalone filter definition and don’t associate it with a subscriber list or data extension, you can reuse the same filter definition with many lists or data extension. You can create different groups or different filter activities that use the same data filter. You can select only one list or data extension per group or Automation Studio filter activity.

![Marketing Cloud Data Filter Concept](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_email-264-0-0-production-enus/d1dd2a58-1d94-4c07-9d6f-d80dc377f3b9/mc_email/images/datafilterconceptimh.jpg)

- **[Create a Marketing Cloud Engagement Data Filter from Profile Attributes](https://help.salesforce.com/s/articleView?id=mktg.mc_es_create_profile_attributes_data_filter.htm&release=264.0.0&type=5)**  
    Follow these steps to create a data filter from profile attributes for subscribers in Email Studio.
- **[Create a Data Filter from a Data Extension](https://help.salesforce.com/s/articleView?id=mktg.mc_es_create_data_extension_data_filter.htm&release=264.0.0&type=5)**  
    Follow these steps to create a data filter from a data extension in Email Studio.
- **[Copy a Marketing Cloud Engagement Data Filter](https://help.salesforce.com/s/articleView?id=mktg.mc_es_copy_data_filter.htm&release=264.0.0&type=5)**  
    Follow these steps to copy an existing data filter in Email Studio. This process creates a new data filter when copying a data extension.
- **[Save a Data Extension Filter](https://help.salesforce.com/s/articleView?id=mktg.mc_es_save_data_extension_filter.htm&release=264.0.0&type=5)**  
    You can create and save a data filter based on the filter settings of a data extension in Marketing Cloud Engagement. You can include more filtered data extensions using the filter as a starting point in Email Studio.
- **[Delete Data Filters in Marketing Cloud Engagement](https://help.salesforce.com/s/articleView?id=mktg.mc_es_delete_data_filters.htm&release=264.0.0&type=5)**  
    Follow these steps to delete one or more data filters in Email Studio.
- **[Data Filter Scenario in Marketing Cloud Engagement](https://help.salesforce.com/s/articleView?id=mktg.mc_es_data_filter_scenario.htm&release=264.0.0&type=5)**  
    You can use the data filter feature in Email Studio to segment a subscriber list with the filter activity.
- **[Data Filter Definition for Marketing Cloud Engagement](https://help.salesforce.com/s/articleView?id=mktg.mc_es_data_filter_definition.htm&release=264.0.0&type=5)**  
    You can create a data filter definition on the Subscribers tab in Email Studio. Choose whether to create a filter that segments a subscriber list or a data extension.
- **[Filter Activity in Marketing Cloud Engagement](https://help.salesforce.com/s/articleView?id=mktg.mc_es_data_filter_activity.htm&release=264.0.0&type=5)**  
    If you use interactions in Email Studio, you can use data filters to segment subscriber lists or data extensions. Select the data filter when you create a filter activity.
- **[Data Filters in a Marketing Cloud Engagement Group](https://help.salesforce.com/s/articleView?id=mktg.mc_es_data_filters_in_a_group.htm&release=264.0.0&type=5)**  
    You can use data filters to segment subscriber lists by selecting the data filter when you create a group, regardless of whether you use interactions in Email Studio.