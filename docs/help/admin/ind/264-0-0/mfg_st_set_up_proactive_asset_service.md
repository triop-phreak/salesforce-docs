---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 37aaafc2816ade90d4241ec1be4748c0344dd6a1346e4cf6359c679a66ed84d0
title: Set Up Proactive Asset Service in Manufacturing Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_st_set_up_proactive_asset_service.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_st_set_up_proactive_asset_service.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a84747a274a474a66c54462f368265bdbbf5ac2a23f44bb09ea7b954cf7992e3
description: Proactive Asset Service uses asset data in Data Cloud to calculate asset health scores based on usage, age, and maintenance history, so that service teams can plan maintenance, upgrades, and replacements before assets fail.
products:
  - Manufacturing
release: "264"
---
# Set Up Proactive Asset Service in Manufacturing Cloud

Proactive Asset Service uses asset data in Data Cloud to calculate asset health scores based on usage, age, and maintenance history, so that service teams can plan maintenance, upgrades, and replacements before assets fail.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Manufacturing Cloud and Data Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d117994e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d117994e72 ">To use Proactive Asset Service:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d117994e72 ">Tableau Next Limited Consumer and Data Cloud Admin permission sets</td>

          </tr>
        </tbody>
      </table>

**Use case:** A service manager reviews the Asset Health Score dashboard each week, sees that a group of older compressors at one customer site is trending down, and schedules preventive maintenance before peak season.

1. From Setup, open the Proactive Asset Service setup page, which walks you through each step.
    
    See [Proactive Asset Service Setup](https://help.salesforce.com/s/articleView?id=xcloud.fs_pas_next_setup.htm&type=5&language=en_US).
2. Connect to Data Cloud, and create an Ingestion API connection for external asset data.
    
    See [Create a Data Cloud Salesforce Connection](https://help.salesforce.com/s/articleView?id=xcloud.fs_pas_next_data_cloud_connect.htm&type=5&language=en_US).
    
    See [Create an Ingestion API Connection](https://help.salesforce.com/s/articleView?id=xcloud.fs_pas_next_ingest_api.htm&type=5&language=en_US).
3. Assign permissions to the users of Proactive Asset Service.
    
    See [Assign Permissions for Proactive Asset Service](https://help.salesforce.com/s/articleView?id=xcloud.fs_pas_next_who_use.htm&type=5&language=en_US).
4. Turn on the required Service Cloud features, install the Service data kit, configure custom fields, and create data streams.
    
    See [Enable Service Cloud Features](https://help.salesforce.com/s/articleView?id=xcloud.fs_pas_next_enable_service_features.htm&type=5&language=en_US).
    
    See [Install and Deploy the Service Cloud Data Kit](https://help.salesforce.com/s/articleView?id=xcloud.fs_pas_next_install_data_kit.htm&type=5&language=en_US).
    
    See [Configure Custom Fields](https://help.salesforce.com/s/articleView?id=xcloud.fs_pas_next_custom.htm&type=5&language=en_US).
    
    See [Create Data Streams](https://help.salesforce.com/s/articleView?id=xcloud.fs_pas_next_data_streams.htm&type=5&language=en_US).
5. Install and turn on Proactive Asset Service Intelligence, and embed the dashboards in Lightning pages.
    
    See [Install and Enable Proactive Asset Service Intelligence](https://help.salesforce.com/s/articleView?id=xcloud.fs_pas_next_enable.htm&type=5&language=en_US).
    
    See [Embed Dashboards](https://help.salesforce.com/s/articleView?id=xcloud.fs_pas_next_dashboards.htm&type=5&language=en_US).
6. (Optional) Enrich record pages with Data Cloud insights, and trigger flows from Data Cloud data.
    
    See [Enrich Your Org with Calculated Insights](https://help.salesforce.com/s/articleView?id=xcloud.fs_pas_next_copy_field.htm&type=5&language=en_US).
    
    See [Trigger Flows with Data Cloud Data](https://help.salesforce.com/s/articleView?id=xcloud.fs_pas_next_data_cloud_flow.htm&type=5&language=en_US).

#### See Also

- [Set Up Connected Assets in Manufacturing Cloud](https://help.salesforce.com/s/articleView?id=ind.mfg_connected_assets.htm&type=5&language=en_US)
- [Stay Ahead of Asset Downtime with Proactive Asset Service](https://help.salesforce.com/s/articleView?id=xcloud.pfs_pas_intro.htm&type=5&language=en_US)
- [Asset Health Score Dashboard](https://help.salesforce.com/s/articleView?id=xcloud.pfs_dashboards_assets.htm&type=5&language=en_US)
- [View the Asset Health Score on a Mobile Device](https://help.salesforce.com/s/articleView?id=xcloud.ca_asset_healthscore_mobile_dashboard.htm&type=5&language=en_US)