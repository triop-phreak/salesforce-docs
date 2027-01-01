---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 920d46a5d6299afda0f359e5a81523e8c554d300158301771876b3bb6967e020
title: Build Queries with Direct Data for Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_direct_data_cdp_calculatedinsight_eg.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_direct_data_cdp_calculatedinsight_eg.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 166cd044c5d9d86874f45adea5f73f5660402362227391843d6522243012c459
description: After you complete setup, CRM Analytics Direct Data for Data 360 lets you create and run queries on Data 360 records in real time. You can also build dashboard charts and tables based on these queries.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Build Queries with Direct Data for Data 360

After you complete setup, CRM Analytics Direct Data for Data 360 lets you create and run queries on Data 360 records in real time. You can also build dashboard charts and tables based on these queries.

Let's say you created a CRM Analytics Direct Data for Data 360 dashboard on the Accounts page that shows customer order insights. To add a chart that shows customer orders by product category:

1. In the dashboard designer, click **Create Query**. Alternatively, add a chart widget to the dashboard and click it.
2. To build the query on a Data 360 data source, click **Salesforce Data Cloud**.
    
    ![Customer Data Platform as datasource for dashboard query](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_direct_data_cdp_datasource.png)
3. Select a Data 360 data source that contains order data. Data 360 data is categorized into one of these source types.
    
    - **Data Lake Objects** gives users access to data ingested by data streams. They're helpful when you want to analyze and monitor raw data in Data Cloud.
    - **Data Models** give users access to data that is already mapped onto standard information models, such as products, orders, and user engagement.
    - **Calculated Insights** are multidimensional metrics that are calculated in Data 360 and can be pulled into CRM Analytics for further analysis.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)
    
    Note Data 360 objects shared to Remote Data 360 orgs are fully supported in CRM Analytics through Direct Query to Data 360.
    
    ![Calculated insight data source type for Customer Data Platform data query](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_direct_data_cdp_datasourcetype.png)
4. In the lens that opens, group the orders by product category.
5. Add total spend and number of orders as measures in the chart.
6. Sort the chart by total spend.
    
    ![Customer Data Platform data query lens](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_direct_data_cdp_querylens.png)
7. To save your changes to the dashboard, click **Done**.
    
    ![Dashboard based on Customer Data Platform data](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_direct_data_cdp_dashboard.png)

For advanced or custom queries, switch to Query mode and write your own custom SQL queries against Data 360 records.