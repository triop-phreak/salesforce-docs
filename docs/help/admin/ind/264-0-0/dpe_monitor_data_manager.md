---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0a4cfd6ecce4ad5d1e6130b37c3ca2f76329e17ce4bcfb35e1817a1987934891
title: Track CRM Analytics (CRMA) Data Sync Status of Definition Runs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dpe_monitor_data_manager.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dpe_monitor_data_manager.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b226b09095a8118f139ae2c5f41bd57f8e2e5d7bd8a031660c8f9ff453c5bdad
description: When you run a definition, the data sync jobs run to extract data from each Salesforce object that’s selected as a data source. For example, if the definition pulls data from the Opportunity and Account objects, a separate data sync appears for each object. After the data syncs are complete, the definition runs. To view the status of data syncs and Data Processing Engine definitions, use the Monitor tab on Data Manager.
products:
  - Cross Cloud
release: "264"
---
# Track CRM Analytics (CRMA) Data Sync Status of Definition Runs

When you run a definition, the data sync jobs run to extract data from each Salesforce object that’s selected as a data source. For example, if the definition pulls data from the Opportunity and Account objects, a separate data sync appears for each object. After the data syncs are complete, the definition runs. To view the status of data syncs and Data Processing Engine definitions, use the Monitor tab on Data Manager.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.dpe_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and availability for Data Processing Engine (DPE).">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d8497e63">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8497e63 ">To view Data Manager:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8497e63 "><span>
                <a href="https://help.salesforce.com/s/articleView?id=ind.dpe_setup.htm&amp;release=264.0.0&amp;type=5" title="Assign users system permissions, object access, and permission sets that they require to manage, run, and monitor Data Processing Engine (DPE) definitions. User permissions for Data Processing Engine vary based on the runtime platform your company uses to run definitions.">View permissions information.</a>
              </span></td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-data_processing_engine-264-0-0-production-enus/9c385009-c11d-4c90-b3f0-c3637b8fae10/images/icon_note.png)

Note During a definition's run, Data Processing Engine replicates source Salesforce object data into temporary datasets in CRM Analytics so the recipe can process it. These replicated datasets count toward your org's total dataset row limit, even when the definition writes results back to a Salesforce object rather than to a dataset. The replicated datasets are listed as connected data assets named after the source object (for example, Account or Event) and are accessible from the Connections tab in Data Manager under SFDC\_LOCAL. The row storage limit applies only to input rows when source data is replicated into CRM Analytics. Output rows written back to a Salesforce object are governed by a separate output limit over a rolling 24-hour window.

1. From the App Launcher, find and select **Data Manager**, and then click **Data Manager**.
    
    ![The Data Manager app appears in the app picker.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-data_processing_engine-264-0-0-production-enus/9c385009-c11d-4c90-b3f0-c3637b8fae10/data_processing_engine/images/dpe_app_picker_data_manager.png)
2. Monitor the data sync jobs for each Salesforce object that’s selected as a data source.
    
    ![The data sync jobs appear in the list of jobs.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-data_processing_engine-264-0-0-production-enus/9c385009-c11d-4c90-b3f0-c3637b8fae10/data_processing_engine/images/dpe_data_manager_monitor_data_syncs.png)
3. Monitor the status of the Data Processing Engine definition.
    
    The Data Processing Engine definition runs after the data sync jobs complete. The Monitor tab shows the definition's run as a Recipe job type. When the run completes, the recipe is removed from the Monitor tab.
    
    ![The definition jobs appear in the list of jobs.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-data_processing_engine-264-0-0-production-enus/9c385009-c11d-4c90-b3f0-c3637b8fae10/data_processing_engine/images/dpe_data_manager_monitor_definitions.png)

To track the status and details of a definition's run, go to Monitor Workflow Services.

#### See Also

- [Run Jobs to Create and Refresh Datasets](https://help.salesforce.com/s/articleView?id=xcloud.sdp_integrate_run_schedule_jobs.htm&type=5&language=en_US)