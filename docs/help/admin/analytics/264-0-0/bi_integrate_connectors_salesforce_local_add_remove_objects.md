---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 46764f05488fba659d700080154bb88b8aac4d7c7c8f16a9358c50805574d1e0
title: Add and Remove Local Salesforce Objects and Fields from Data Sync
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_integrate_connectors_salesforce_local_add_remove_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_connectors_salesforce_local_add_remove_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aa3f048ea45d7075c1212a356d12ed783ad634c48b8a39181a87061fb8264047
description: Update data sync to keep up with your changing business by adding local Salesforce objects, removing objects, and managing which fields are synced. Synced data is stored in CRM Analytics as objects that you can use in recipes.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Add and Remove Local Salesforce Objects and Fields from Data Sync

Update data sync to keep up with your changing business by adding local Salesforce objects, removing objects, and managing which fields are synced. Synced data is stored in CRM Analytics as objects that you can use in recipes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note For help with managing data sync for remote objects, see [Add and Remove Remote Objects and Fields from Data Sync](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_connectors_replicate_connection.htm&release=264.0.0&type=5 "Update data sync for connected external data sources to keep up with your changing business by adding objects, removing objects, and managing which fields are synced. Synced data is stored in CRM Analytics as objects that can be used in recipes.").

1. From Data Manager, click the **Connections** tab. All objects configured to sync are listed under their connection name. The default local connection is SFDC\_LOCAL.
2. To add an object and its fields:
    1. Next to a local connection, click ![Actions button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/analytics/images/actions_button.png) and select **Edit Objects**.
    2. Find the object to add by scrolling or use the search bar, and select it.
    3. Select the fields that you want to sync.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)
        
        Note When importing amount fields containing currencies, if the source currency is different, the imported values are converted to the destination org's default currency (Integration User currency). If the source amount is in the destination org's default currency, no conversion is made.
    4. Optionally, edit the field’s attributes or filter the data synced to CRM Analytics from Data Sync Filter.
    5. Click **Save**.
3. To add or remove a field from data sync for an object already configured for sync:
    1. From the Connections tab, select the connection associated with the object. Use the search bar to find the connection and object if you have many connections. The connection's associated objects are listed.
    2. Click the name of the object to see its columns. Fields already included for sync are selected.
    3. To add a field, select the checkbox next to the field. To remove a field, deselect the checkbox next to the field.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)
        
        Note If you delete any sync-enabled field or make any sync-enabled field inaccessible to the Analytics Integration User profile, an object's data sync fails. [Undelete the field](https://help.salesforce.com/articleView?id=fields_managing_deleted_fields.htm&type=5&language=en_US), restore access for the Analytics Integration User profile, or deselect the field from data sync to ensure that sync runs successfully.
    4. Click **Save**.
4. To remove, or disconnect, an object from data sync:
    1. From the Connections tab, select the connection associated with the object. Use the search bar to find the connection and object if you have many connections. The connection's associated objects are listed.
    2. Click the menu ![Actions button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/analytics/images/actions_button.png) to the right of the object that you want to remove.
    3. Click **Disconnect Object**.
    4. Click **Disconnect**.
        
        If the locally synced object is used in one or more recipes, the disconnect fails. If possible, remove the object from any recipes and try again. For a complex recipe, you can download the recipe JSON, delete it, and then create a new recipe and upload the recipe JSON. Now, the disconnected object shows up as an error, but you can switch the input to direct data or a different synced object. Keep in mind that using direct data impacts recipe limits and performance.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note The most recently saved local Salesforce object field attributes are applied to the database. Field attributes can be modified in Data Manager or using a dataflow’s SFDCdigest node. If you use dataflows, check both places before saving to avoid overwriting the field metadata.