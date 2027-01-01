---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fb828098994d8fa86e3e4b8b9afcf418871f8511c42a669b183e97770c5214b3
title: Revert to the Standard Provider Search Data Processing Engine Definition
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_provider_search_data_processing_engine_revert.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_search_data_processing_engine_revert.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c7d9fa64de0a00b37cc81b74104fee6dabfba04fe6365283a92c464ffb549c76
description: Deactivate your custom Data Processing Engine (DPE) definition and begin using the standard Provider Search DPE definition again to sync data to Care Provider Searchable Field records.
products:
  - Health
release: "264"
---
# Revert to the Standard Provider Search Data Processing Engine Definition

Deactivate your custom Data Processing Engine (DPE) definition and begin using the standard Provider Search DPE definition again to sync data to Care Provider Searchable Field records.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d246615e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d246615e66 ">To administer Health Cloud:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d246615e66 ">Health Cloud Foundation permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d246615e66 ">To use Data Processing Engine:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d246615e66 ">Data Pipelines Base User permission</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d246615e66 ">To enable Data Pipelines:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d246615e66 ">Customize application</td>

          </tr>
        </tbody>
      </table>

1. Deactivate your custom Provider Search DPE definition and the scheduled flow that runs it.
    1. From Setup, in the Quick Find box, enter Data Process, and then select **Data Processing Engine**. Click your definition, and then click **Deactivate**.
    2. From Setup, in the Quick Find box, enter Flows, and then select **Flows**. Click your flow, and then click **Deactivate**.
2. From Setup, in the Quick Find box, enter Provider Search, and then select **Provider Search Settings**.
3. Click **Custom Data Processing Engine Definition**, and then disable DPE Transaction Observer.
4. Click **Getting Started**, and then enable Standard Provider Search Data Sync.
5. Click **Manual Sync Data**.
    
    It takes time to sync the data. For Provider Search, only one data pipeline recipe can run at a time. Use the Jobs Monitor tab of Data Manager to see the status of your sync. Use the Usage tab to see the current hours of recipe job run time for the month.
6. After the data is synchronized, run a provider search and check that everything is working as expected.

#### See Also

- [Synchronize Provider Search Data Manually](https://help.salesforce.com/s/articleView?id=ind.admin_provider_search_data_sync.htm&release=264.0.0&type=5 "The standard Data Processing Engine (DPE) definition automatically updates the Care Provider Searchable Field records used for Provider Search one time per day. If you’re testing your setup and don’t want to wait for the automatic data sync, use the on-demand manual data sync.")
- [Manage Data Processing Engine Definitions](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_view_dpe_definitions.htm&type=5&language=en_US)