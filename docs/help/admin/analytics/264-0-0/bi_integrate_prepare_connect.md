---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3ba51cf8a7ae797a92620d852370ab30ea21fd2e7936be31b319f00056999986
title: Connect to a Data Source or Target
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_integrate_prepare_connect.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_prepare_connect.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bf606fc32a4bff7ab0b659c9f64e2f450e735391b1b8f567b83466e64be1f6de
description: Connect to data in your local Salesforce org, external orgs, and other sources, such as apps, data warehouses, and database services. Use an input connector to extract data from a data source. Use an output connector to load the recipe results into a target.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Connect to a Data Source or Target

Connect to data in your local Salesforce org, external orgs, and other sources, such as apps, data warehouses, and database services. Use an input connector to extract data from a data source. Use an output connector to load the recipe results into a target.

To use an output connector, the org admin must first enable it in Setup.

1. From the App Launcher, open Data Manager.
    
    ![Data Manager is an app listed in the App Launcher.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/analytics/images/sdp_app_picker_data_manager.png)
2. In the left panel, select **Connections**.
    
    ![The connection page showing the default connection to your local Salesforce org with the default connected objects.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/analytics/images/bi_data_manager_connect_page.png)
    
    By default, you have a connection to your local Salesforce org.
3. To connect to a different data source or create another connection to the same data source, click **New Connection**.
4. Select the connection type.
    
    For example, select **Salesforce External Connector** to connect to another Salesforce org.
    
    ![The Select Connector dialog showing a list of connectors with the Salesforce External Connector selected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/analytics/images/bi_data_manager_select_connection_type.png)
5. Enter and save the connection details.
    
    The connector help pages in this section provide information on the details needed for each connector.
6. In the Edit objects dialog box, for each object you want to extract data from.
    1. Select the object.
        
        ![The Select an Object page shows all objects in the data source.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/analytics/images/bi_connection_select_object.png)
    2. On the Columns tab, select the object’s fields that you want to extract data from.
        
        A field name can only include letters, numbers, periods, underscores, or dashes. The data sync fails if the field name contains other characters, such as brackets.
    3. On the Data Preview tab, review the sample records to ensure that you’re pulling the correct fields and that the fields have the expected data.
        
        ![The Preview Source Data page shows a sample of records for the selected fields.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/analytics/images/bi_connection_field_data_preview.png)
    4. On the Data Sync Filter tab, add filters if you want to extract a subset of records from the object.
        
        ![The Preview Source Data page shows a sample of records for the selected fields.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/analytics/images/bi_connection_field_data_filter.png)
7. When you’ve added all the objects you want to sync, click **Save**. The connection and its objects appear in the connections list.
    
    ![The object appears under the connection type in the Connect tab.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/analytics/images/bi_connection_object_added.png)
8. To change the field selections, attributes, or filter for an object, click the object name.
9. To add objects to a connection, click the dropdown next to the connection name and click **Edit Objects**.
    
    ![The object appears under the connection type in the Connect tab.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/analytics/images/bi_connection_edit_objects.png)