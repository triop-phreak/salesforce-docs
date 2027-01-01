---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cd9512fa3f987831f9f3368a2dbf651aa423f7f361bc341204629dc66d017317
title: Add and Remove Remote Objects and Fields from Data Sync
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sdp_connectors_replicate_connection.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sdp_connectors_replicate_connection.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 444fa196e969e0c0982857a556f48ce6d606d725756063d0fcc98213190d2405
description: Update data sync for connected external data sources to keep up with your changing business by adding objects, removing objects, and managing which fields are synced. Synced data is stored in Salesforce Data Pipelines as objects that can be used in recipes.
products:
  - Cross Cloud
release: "264"
---
# Add and Remove Remote Objects and Fields from Data Sync

Update data sync for connected external data sources to keep up with your changing business by adding objects, removing objects, and managing which fields are synced. Synced data is stored in Salesforce Data Pipelines as objects that can be used in recipes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Salesforce Data Pipelines, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d21887e49">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21887e49 ">To create a connection:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21887e49 ">Edit CRM Analytics Dataflows</td>
          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/images/icon_note.png)

Note For help with managing data sync for local Salesforce objects, see [Add and Remove Local Salesforce Objects and Fields from Data Sync](https://help.salesforce.com/s/articleView?id=xcloud.sdp_connectors_salesforce_local_add_remove_objects.htm&release=264.0.0&type=5 "Update data sync to keep up with your changing business by adding local Salesforce objects, removing objects, and managing which fields are synced. Synced data is stored in Salesforce Data Pipelines as objects that you can use in recipes.").

1. From Data Manager, click the **Connections** tab. All objects configured to sync are listed under their connection name.
2. To add an object and its fields:
    1. Click the dropdown ![Actions button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/actions_button.png) next to the connection. An object’s associated connection determines its sync schedule.
    2. Select **Edit Objects**.
    3. Find the object to add by scrolling or use the search bar. Select the checkbox next to the object.
    4. Select the checkbox next to the fields that you want to sync.
    5. Optionally, edit the field's attributes with ![Click the field attributes button to see attributes in a replication](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_integrate_replication_field_attributes_button.png).
        
        To use the field as a primary key for the object, enable the **Is Unique ID** attribute. Using defined primary keys allows updates to massive datasets in minutes by only processing changed records.
    6. If you’re using a connector that supports filtering the data synced to Salesforce Data Pipelines, use the Data Sync Filter.
    7. Click **Save**.
3. To add or remove a field from data sync for an object already configured for sync:
    
    1. From the Connections tab, select the connection associated with the object. Use the search bar to find the connection and object if you have more than one connection. The connection's associated objects are listed.
    2. Click the name of the object to see its columns. Fields already included for sync are selected.
    3. To add a field, select the checkbox next to the field. To remove a field, deselect the checkbox next to the field.
    4. Click **Save**.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/images/icon_important.png)
    
    Important Only field names with combinations of alphanumeric, dot, underscore, or dash characters are supported. If a connector includes field names that contain other characters,such as spaces or brackets, the sync fails.
4. To remove, or disconnect, an object from data sync:
    1. From the Connections tab, select the connection associated with the object. Use the search bar to find the connection and object if you have more than one connection. The connection's associated objects are listed.
    2. Click the menu ![Actions button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/actions_button.png) to the right of the object that you want to remove.
    3. Click **Disconnect Object**.
    4. Click **Disconnect**.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/images/icon_note.png)
        
        Note Remove the object from all recipes before you disconnect. Data sync stops pulling data from the data source to Salesforce Data Pipelines when you disconnect an object. This impacts recipes and other assets that use this synced data.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/images/icon_note.png)

Note

- Only field label changes appear in the preview data.
- The default value and precision must be consistent between combined data sources. Review other data sources’ configuration when changing the value and precision.
- For existing non-S3 connected objects, you can change measure and date field types to text. If you change a field to text and want to change it back, return to the field selection screen. Deselect the field, and select the field again. The field’s original type is restored when you continue to the preview screen.
- For new S3 connected objects, you can change any field type to any other field type. For existing connected S3 objects, you can change field types if you remove the object and fields then recreate them, or transform them after extraction.
- If the connection with your remote system times out, no rows load in the data preview. You can continue to edit field attributes and save, or cancel and try again to see if we're able to pull the data.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/images/icon_important.png)

Important Connected objects are synced the next time the sync runs for the connection. To make the data immediately available in a recipe, sync manually.

#### See Also

- [Salesforce External Connections](https://help.salesforce.com/s/articleView?id=xcloud.sdp_connectors_salesforce_external_settings.htm&release=264.0.0&type=5 "Use a Salesforce external connector to sync data from another Salesforce org to Salesforce Data Pipelines. External connectors require OAuth 2.0 for server to server communication.")