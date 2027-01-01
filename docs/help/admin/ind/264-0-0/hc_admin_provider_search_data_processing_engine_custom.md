---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1cf6cd967e20528ccf02e1586c57970209ddbed365bb756634fa161871f11ec9
title: Create a Custom Provider Search Data Processing Engine Definition
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_provider_search_data_processing_engine_custom.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_search_data_processing_engine_custom.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3e9d2516dc85ef43122d057db3130d9026b7ac52afa87d811651c4e3e970daea
description: Transform provider search data based on your business requirements by cloning the standard Provider Search Data Processing Engine (DPE) definition and then editing the cloned version. Your custom DPE definition can sync data to Care Provider Searchable Field records or to custom searchable object records.
products:
  - Health
release: "264"
---
# Create a Custom Provider Search Data Processing Engine Definition

Transform provider search data based on your business requirements by cloning the standard Provider Search Data Processing Engine (DPE) definition and then editing the cloned version. Your custom DPE definition can sync data to Care Provider Searchable Field records or to custom searchable object records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
                or Life Sciences Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d171055e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d171055e66 ">To administer Health Cloud:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d171055e66 ">Health Cloud Foundation permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d171055e66 ">To use Data Processing Engine:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d171055e66 ">Data Pipelines Base User permission</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d171055e66 ">To enable Data Pipelines:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d171055e66 ">Customize application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d171055e66 ">To edit a custom Data Processing Engine definition for Provider Search:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d171055e66 ">Healthcare Provider Search Fields Access permission set </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d171055e66 ">To run a Data Processing Engine definition:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d171055e66 ">
              <p>Customize Application</p>
              <p>AND</p>
              <p>Modify All Data</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Data Pipelines Base User</p>
            </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_important.png)

Important We recommend you edit and test your custom DPE definition in a sandbox environment. The definition is complex and involves many dependencies between the different data source nodes. Make sure it works as expected before activating it in a production environment.

1. Confirm that Data Pipeline is enabled in your org. From Setup, in the Quick Find box, enter Data Pipeline, and then select **Getting Started** under Data Pipeline.
2. If you want your custom DPE definition to sync data to custom searchable object records, configure your custom searchable object.
    
    You reference this object in your custom DPE definition.
3. Clone the standard Provider Search DPE definition.
    1. From Setup, in the Quick Find box, enter Provider Search, and then select **Provider Search Settings**.
    2. Click the **Custom Data Processing Engine Definition** tab.
    3. Click **Generate DPE Definition**.
        
        Generating the definition can take a few minutes.
4. In the Quick Find box, enter Data Process, and then select **Data Processing Engine**.
5. Click the cloned version of the DPE definition. It’s named ProviderSearch\_Custom\_<org ID>\_<timestamp>.
    
    The node canvas in the Data Processing Engine Builder provides a visual representation of the definition’s nodes, so you can see how the nodes are related to one another. Each node type has a different color, and the icons indicate what the definition contains. Use buttons to zoom in or out or fit the layout to the screen. To view the nodes contained in the definition, click **Nodes and Variables**.
6. To edit the DPE definition, deactivate it. To configure a node or highlight its path, click the node to open the menu.
    
    If you change the configuration of a node, follow the paths the node takes and make related updates in other nodes.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note We recommend you assign only the Automated Process user (autoproc) on the Upsert Searchable Records writeback node. As the Automated Process user creates the CareProviderSearchableField records, assigning a different user may break the DPE run for those records. Additionally, don't assign any user on the Upsert Sync Logs writeback node as you can't give users access to Provider Search Sync Logs.
7. If you use a custom DPE definition to sync data to Care Provider Searchable Field records, disable the Standard Provider Search Data Sync.
    1. From Setup, in the Quick Find box, enter Provider Search, and then select **Provider Search Settings**.
    2. Disable Standard Provider Search Data Sync.
        
        Disabling this setting prevents the standard DPE definition from syncing data to the same records as your custom DPE definition.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
        
        Note If you use a custom DPE definition to sync data to custom searchable object records, and you also use Intelligent Appointment Management, you must enable the Standard Provider Search Data Sync. Intelligent Appointment Management relies on Care Provider Searchable Field records and doesn’t support custom searchable object records. Keep in mind that in this configuration, search results in Provider Search and Intelligent Appointment Management don’t necessarily match because different DPE definitions sync data to different searchable object records.
8. Enable the transaction observer.
    1. From Provider Search Settings in Setup, click the **Custom Data Processing Engine Definition** tab.
    2. Enable DPE Transaction Observer.
        
        The transaction observer monitors updates to data referenced by the standard Provider Search DPE definition. With this preference turned on, the custom DPE sync job can identify which records to create or update based on changes to standard Provider Search fields.
9. In the Data Processing Engine Builder, run the DPE definition.
    1. Activate your DPE definition.
    2. Click **Run Definition** and then follow the steps in the flow.
    3. To confirm your choice, click **Next**.
    4. For the OwnerIDToSet input variable, enter the user ID for the owner of searchable object records. Then click **Next**.
        
        We recommend assigning an admin user as the record owner. Make sure that the user you select has a Create and Edit access for the Care Provider Searchable Field object or your custom searchable object. By default, the Autoproc User owns the Care Provider Searchable Field records.
    5. Click **Run Definition**.
10. Confirm that the definition synced data to searchable object records.
11. To continue editing the definition, deactivate it. Then edit the definition, activate it, and run it again.
12. Create a scheduled flow that runs your definition. For details, see [Run a Data Processing Engine Definition in Flows](https://help.salesforce.com/s/articleView?id=ind.dpe_run.htm&type=5&language=en_US).

#### See Also

- [Data Processing Engine](https://help.salesforce.com/s/articleView?id=ind.dpe_intro.htm&type=5&language=en_US)