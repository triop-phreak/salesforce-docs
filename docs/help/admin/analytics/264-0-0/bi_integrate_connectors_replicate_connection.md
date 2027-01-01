---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 978511c5682abb2cd48d35849f62ce88143806c6395e6b8b39186d188f2f8eb1
title: Add and Remove Remote Objects and Fields from Data Sync
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_integrate_connectors_replicate_connection.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_connectors_replicate_connection.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6b744fc294472992d0cc726cf04ae0f643134e8c09c2b13a0cb8ef14db75b87e
description: Update data sync for connected external data sources to keep up with your changing business by adding objects, removing objects, and managing which fields are synced. Synced data is stored in CRM Analytics as objects that can be used in recipes.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Add and Remove Remote Objects and Fields from Data Sync

Update data sync for connected external data sources to keep up with your changing business by adding objects, removing objects, and managing which fields are synced. Synced data is stored in CRM Analytics as objects that can be used in recipes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with CRM Analytics, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Also available in <strong>Developer</strong> Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d116024e47">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d116024e47 ">To create a connection:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d116024e47 ">Edit CRM Analytics Dataflows</td>
          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note For help with managing data sync for local Salesforce objects, see [Add and Remove Local Salesforce Objects and Fields from Data Sync](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_connectors_salesforce_local_add_remove_objects.htm&release=264.0.0&type=5 "Update data sync to keep up with your changing business by adding local Salesforce objects, removing objects, and managing which fields are synced. Synced data is stored in CRM Analytics as objects that you can use in recipes.").

1. From Data Manager, click the **Connections** tab. All objects configured to sync are listed under their connection name.
2. To add an object and its fields:
    1. Click the dropdown ![Actions button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/analytics/images/actions_button.png) next to the connection. An object’s associated connection determines its sync schedule.
    2. Select **Edit Objects**.
    3. Find the object to add by scrolling or use the search bar. Select the checkbox next to the object.
    4. Select the checkbox next to the fields that you want to sync.
    5. Optionally, edit the field's attributes with ![Click the field attributes button to see attributes in a replication](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/analytics/images/bi_integrate_replication_field_attributes_button.png).
        
        To use the field as a primary key for the object, enable the **Is Unique ID** attribute. Using defined primary keys allows updates to massive datasets in minutes by only processing changed records.
    6. If you’re using a connector that supports filtering the data synced to CRM Analytics, use the Data Sync Filter.
    7. Click **Save**.
3. To add or remove a field from data sync for an object already configured for sync:
    
    1. From the Connections tab, select the connection associated with the object. Use the search bar to find the connection and object if you have more than one connection. The connection's associated objects are listed.
    2. Click the name of the object to see its columns. Fields already included for sync are selected.
    3. To add a field, select the checkbox next to the field. To remove a field, deselect the checkbox next to the field.
    4. Click **Save**.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_important.png)
    
    Important Only field names with combinations of alphanumeric, dot, underscore, or dash characters are supported. If a connector includes field names that contain other characters,such as spaces or brackets, the sync fails.
4. To remove, or disconnect, an object from data sync:
    1. From the Connections tab, select the connection associated with the object. Use the search bar to find the connection and object if you have more than one connection. The connection's associated objects are listed.
    2. Click the menu ![Actions button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/analytics/images/actions_button.png) to the right of the object that you want to remove.
    3. Click **Disconnect Object**.
    4. Click **Disconnect**.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)
        
        Note Remove the object from all recipes before you disconnect. Data sync stops pulling data from the data source to CRM Analytics when you disconnect an object. This impacts recipes and other assets that use this synced data.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note

- Only field label changes appear in the preview data.
- The default value and precision must be consistent between combined data sources. Review other data sources’ configuration when changing the value and precision.
- For existing non-S3 connected objects, you can change measure and date field types to text. If you change a field to text and want to change it back, return to the field selection screen. Deselect the field, and select the field again. The field’s original type is restored when you continue to the preview screen.
- For new S3 connected objects, you can change any field type to any other field type. For existing connected S3 objects, you can change field types if you remove the object and fields then recreate them, or transform them after extraction.
- If the connection with your remote system times out, no rows load in the data preview. You can continue to edit field attributes and save, or cancel and try again to see if we're able to pull the data.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_important.png)

Important Connected objects are synced the next time the sync runs for the connection. To make the data immediately available in a recipe, sync manually.

#### See Also

- [Configure Incremental Sync for Salesforce Data](https://help.salesforce.com/s/articleView?id=analytics.bi_extract_data_incrementally_in_replication.htm&release=264.0.0&type=5 "Before you run or schedule data sync, specify whether the sync extracts incremental changes or all records from each Salesforce object. By default, CRM Analytics performs an incremental sync. An incremental sync runs faster because it extracts only the latest changes to the Salesforce object.")
- [Schedule, Run, and Monitor Data Sync](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_schedule_run_monitor_replication.htm&release=264.0.0&type=5 "In CRM Analytics, you can schedule sync to run automatically, manually run a sync, and monitor a sync's progress, all in the data manager.")