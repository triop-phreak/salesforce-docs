---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7a53f0fdcad1bcc4ca377e5b33e09b2c5b15f3130558d79f07c9a2258edef649
title: Connect and Sync Your Data to CRM Analytics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_integrate_connectors.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_connectors.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 37fbc8bac5919079343bed176ef2f9278b7656cedfa1f5d22c5d6fa809248f66
description: Use the CRM Analytics connectors to connect data inside and outside of Salesforce. You can access data in your local org and external Salesforce orgs, apps, data warehouses, and database services.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Connect and Sync Your Data to CRM Analytics

Use the CRM Analytics connectors to connect data inside and outside of Salesforce. You can access data in your local org and external Salesforce orgs, apps, data warehouses, and database services.

After you connect to a data source, configure data sync to extract the needed source data into connected objects. You can then prepare the data in these connected objects using a recipe to create your final dataset.

![Overview graphic of connectors](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/analytics/images/bi_integrate_connectors_overview.png)

- **[Connect to a Data Source or Target](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_prepare_connect.htm&release=264.0.0&type=5)**  
    Connect to data in your local Salesforce org, external orgs, and other sources, such as apps, data warehouses, and database services. Use an input connector to extract data from a data source. Use an output connector to load the recipe results into a target.
- **[Connect to Local Salesforce Data](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_connectors_salesforce_local.htm&release=264.0.0&type=5)**  
    Use the Salesforce Connector to manage the data synced between your local Salesforce org and CRM Analytics. Filter data synced to CRM Analytics, create more connections using the Salesforce Local connector, manage objects between connections, and add or remove objects and fields from sync. Use the Salesforce External connector to sync data from a remote Salesforce org.
- **[Connect to Data Outside of Salesforce](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_connectors_remote.htm&release=264.0.0&type=5)**  
    Create a remote connection to sync external data with CRM Analytics. For each connector, we provide information on how to create the connection, configure its properties, and track important considerations.
- **[Pre-Pull Data for Recipes with Data Sync](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_replication.htm&release=264.0.0&type=5)**  
    Use data sync to pull data to CRM Analytics on a regular schedule. By scheduling sync from Salesforce and remote systems ahead of time, your recipes have less to do and run faster. To lighten the load even more, CRM Analytics can sync supported local Salesforce data incrementally by default, meaning that only data that’s changed gets synced.