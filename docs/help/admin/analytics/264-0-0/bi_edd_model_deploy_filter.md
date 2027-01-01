---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b6182852a5a0db3cdc4dbcb22634a84c138e611fb6fca8178aa08e12a0ea2b1a
title: Configure Segmentation Filters
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_edd_model_deploy_filter.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_edd_model_deploy_filter.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 265bf0048cfc6697000bebb4973679e65eba25d835ee7f7b1fd1392f2bd582a6
description: Choose whether to use the model to get predictions on all data or on just a segment (subset) of the data. For example, you can focus on a specific product model or a group of customers. A prediction definition can contain multiple models in which each model produces predictions for a different segment.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Configure Segmentation Filters

Choose whether to use the model to get predictions on all data or on just a segment (subset) of the data. For example, you can focus on a specific product model or a group of customers. A prediction definition can contain multiple models in which each model produces predictions for a different segment.

![Deploy Model page, showing focus options](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edd_model_deploy_filters.png)

1. If you want to add filters, select **Yes, focus on a segment (Advanced)** and specify one or more filters.
    
    ![Menus for adding segmentation filters](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edd_model_deploy_filters_add.png)
    
    A filter defines a condition that selects the records to include in a segment. For each filter, select the field and operator (such as Equals, Contains, or Starts with), and then specify a value.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)
    
    Note
    
    - Filter expressions are case-sensitive. The value you specify must be an exact match. For example, "software" and "Software" are different matches. If your data contains variations in capitalization, consider cleansing your data during data prep to standardize patterns of uppercase and lowercase characters. For instructions on preparing data and data integration options, see [Integrate and Prepare Data for Analysis](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_data_integration.htm&release=264.0.0&type=5 "You can use CRM Analytics lenses and dashboards to analyze your data. To prepare the data for analysis and increase performance when processing large amounts of data, first load, clean, and transform the data into datasets.").
    - Einstein displays object fields to which you have access. If you don't see an object field you expect, check the field-level security settings for your user account to ensure that you have at least read access to that field in the Salesforce object.
2. Click **Next**.