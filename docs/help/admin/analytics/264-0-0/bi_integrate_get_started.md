---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cf53d7902c093584571ac7b559520055d8c4a7f9d47dd2374af29d041d66ff4b
title: Get Started with Data Integration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_integrate_get_started.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_get_started.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 41541c6ec30860c7f2a6bf87906dff80710847eb3efaed81d3b0f9c19846e80e
description: In CRM Analytics, data integration involves gathering and preparing the Salesforce and external data you want to analyze. External data is data that resides outside of the Salesforce org that you use for Analytics, such as data from another Salesforce org, outside applications, spreadsheets, and databases. After integrating the data, you prepare it into datasets. Data preparation is the process of transforming your data into a form that’s meaningful and valuable to the people consuming it. For example, you can define data preparation logic that combines data from two data sources and cleans up inconsistencies, such as differently formatted dates and codes. Users then explore and visualize datasets through CRM Analytics lenses and dashboards.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Get Started with Data Integration

In CRM Analytics, data integration involves gathering and preparing the Salesforce and external data you want to analyze. External data is data that resides outside of the Salesforce org that you use for Analytics, such as data from another Salesforce org, outside applications, spreadsheets, and databases. After integrating the data, you prepare it into datasets. Data preparation is the process of transforming your data into a form that’s meaningful and valuable to the people consuming it. For example, you can define data preparation logic that combines data from two data sources and cleans up inconsistencies, such as differently formatted dates and codes. Users then explore and visualize datasets through CRM Analytics lenses and dashboards.

For faster queries when using large amounts of data involving millions or billions of rows, load the data into datasets. A dataset is a collection of related data that is stored in an indexed, denormalized, and highly compressed form.

Recipes allow you to prepare your data before loading it into datasets. For example, with a recipe, you can perform data preparation tasks before loading it into a dataset. You can clean, aggregate, and transform your data. You can also create columns based on calculations of existing data. However, CRM Analytics offers multiple ways to load your data into datasets, like .csv upload and dataflows—choose the approach that best meets your needs.

Recipes follow an extract-transform-load process for preparing data using the Data Prep tool. To speed up the process of getting data into datasets, a data sync pulls data from the data source in advance and stores it in connected objects inside CRM Analytics. A recipe then uses the connected objects as sources, prepares that data, and then loads the results into one or more datasets.

![A sync job extracts data from the source and loads it into a connected object. A recipe or dataflow pulls the data from the connected object, prepares the data, and then loads it into a dataset.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_integration_sourceToTarget_syncDataflowRecipe_simplified.png)

To set up access to source data, create a connection. When you create a connection, select objects and columns to pull data from. You can add a filter to the connection to extract a subset of all rows. In the connection properties, you also specify a user account that determines what data the connection can access. For example, to access data in Amazon S3, specify an Amazon S3 user account. If the user account doesn’t have access to an object, the connection can’t pull data from that object.

After you create a connection, run its data sync to extract the data from each selected object in the data source and store it in the corresponding CRM Analytics connected object. After you run a data sync for the first time, you can add the connected objects as sources for recipes. In data prep, you can add transformations to prepare the data in the connected objects and output the results into datasets.

![The sync jobs load source data into connected objects, then recipes and dataflows prepare connected object data and load the results into datasets.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_integration_sourceToTarget_syncDataflowRecipe.png)

Run the recipe to create datasets. Continue to run them to refresh the data. You can run data sync and recipes on demand. You can also schedule them to run on an ongoing basis. To ensure that your recipes use the latest data, schedule data sync jobs to complete before dependent recipes run.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_tip.png)

Tip With Salesforce Direct Data, you don’t need to load Salesforce data into a dataset to analyze it in an Analytics dashboard. Instead, a dashboard widget can query a Salesforce object directly. Direct Data queries are especially useful when a dataset can’t be refreshed fast enough, such as when you want to analyze data every 2 minutes, but the dataset refreshes every 15 minutes.

However, it’s important to monitor query performance when using Direct Data on large objects. If the Salesforce object contains millions of records, sometimes queries can be faster on a dataset than direct queries on the Salesforce object.

- **[About Datasets](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_datasets.htm&release=264.0.0&type=5)**  
    A CRM Analytics _dataset_ is a collection of related data that can be viewed in a tabular format. The data can come from many sources, including Salesforce objects, external data sources, and even other datasets.
- **[Ways to Get Data from Data Sources Into Datasets](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_get_data_into_datasets.htm&release=264.0.0&type=5)**  
    To populate datasets with data from data sources, you can import the data directly from the source. Or, you can extract the data from the source and prepare it before loading it into a dataset.
- **[Plan for Your Data Integration Project](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_plan_project.htm&release=264.0.0&type=5)**  
    Before you build your data integration solution, think about the use case you want to analyze and the data you need to get you there.
- **[Considerations Before Integrating Data into Datasets](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_considerations.htm&release=264.0.0&type=5)**  
    This section covers expected behavior and limitations to consider before integrating data into datasets.

#### See Also

- [Considerations Before Integrating Data into Datasets](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_considerations.htm&release=264.0.0&type=5 "This section covers expected behavior and limitations to consider before integrating data into datasets.")
- [Ways to Get Data from Data Sources Into Datasets](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_get_data_into_datasets.htm&release=264.0.0&type=5 "To populate datasets with data from data sources, you can import the data directly from the source. Or, you can extract the data from the source and prepare it before loading it into a dataset.")
- [Why Should I Use Recipes Instead of Dataflows?](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_prepare.htm&release=264.0.0&type=5 "Recipes and dataflows both prepare data. Compared to dataflows, recipes are newer and are recommended for functionality and ease of use. Recipes allow you to preview the data as you transform it, while dataflows only show your node schema. For example, recipes have more join types and transformations with built-in machine learning - such as Predict Missing Values and Detect Sentiment - that aren’t available in dataflows. Recipes can also aggregate data to a higher level.")