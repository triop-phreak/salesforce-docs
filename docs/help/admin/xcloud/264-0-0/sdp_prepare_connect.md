---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 509611023906b8cc68d6579386bcb5bf0b6e16329640af762056bec558f80dc8
title: Connect to a Data Source or Target
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sdp_prepare_connect.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sdp_prepare_connect.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6c18ca3f7005d6175d3e61948f590744f625a2c3e01dd6f1a93dfb77bf08467d
description: Use the Salesforce Data Pipelines connectors to connect data inside and outside of Salesforce. You can access data in your local Salesforce org, external orgs, and other sources, such as apps, data warehouses, and database services.
products:
  - Cross Cloud
release: "264"
---
# Connect to a Data Source or Target

Use the Salesforce Data Pipelines connectors to connect data inside and outside of Salesforce. You can access data in your local Salesforce org, external orgs, and other sources, such as apps, data warehouses, and database services.

1. From the App Launcher, open Data Manager.
    
    ![Data Manager is an app listed in the App Launcher.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/sdp_app_picker_data_manager.png)
2. In the left panel, select **Connections**.
    
    ![The connection page showing the default connection to your local Salesforce org with the default connected objects.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_data_manager_connect_page.png)
    
    By default, you have a connection to your local Salesforce org.
3. To connect to a different data source or create another connection to the same data source, click **New Connection**.
4. Select the connection type.
    
    For example, select **Salesforce External Connector** to connect to another Salesforce org.
    
    ![The Select Connector dialog showing a list of connectors with the Salesforce External Connector selected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_data_manager_select_connection_type.png)
5. Enter and save the connection details.
    
    The connector help pages in this section provide information on the details needed for each connector.
6. In the Edit objects dialog box, for each object you want to extract data from.
    1. Select the object.
        
        ![The Select an Object page shows all objects in the data source.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_connection_select_object.png)
    2. On the Columns tab, select the object’s fields that you want to extract data from.
        
        A field name can only include letters, numbers, periods, underscores, or dashes. The data sync fails if the field name contains other characters, such as brackets.
    3. On the Data Preview tab, review the sample records to ensure that you’re pulling the correct fields and that the fields have the expected data.
        
        ![The Preview Source Data page shows a sample of records for the selected fields.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_connection_field_data_preview.png)
    4. On the Data Sync Filter tab, add filters if you want to extract a subset of records from the object.
        
        ![The Preview Source Data page shows a sample of records for the selected fields.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_connection_field_data_filter.png)
7. When you’ve added all the objects you want to sync, click **Save**. The connection and its objects appear in the connections list.
    
    ![The object appears under the connection type in the Connect tab.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_connection_object_added.png)
8. To change the field selections, attributes, or filter for an object, click the object name.
9. To add objects to a connection, click the dropdown next to the connection name and click **Edit Objects**.
    
    ![The object appears under the connection type in the Connect tab.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_connection_edit_objects.png)

#### See Also

- [Connect to Local Salesforce Data](https://help.salesforce.com/s/articleView?id=xcloud.sdp_connectors_salesforce_local.htm&release=264.0.0&type=5 "Use the prebuilt Salesforce Connector to manage the data synced between your local Salesforce org and Data Pipeline. Filter data synced to Data Pipelines, create more connections using the Salesforce Local connector, manage objects between connections, and add or remove objects and fields from sync. Use the Salesforce External connector to sync data from a remote Salesforce org.")
- [Connect to Data Outside of Salesforce](https://help.salesforce.com/s/articleView?id=xcloud.sdp_connectors_remote.htm&release=264.0.0&type=5 "Create a remote connection to sync external cloud data with Salesforce Data Pipelines.")