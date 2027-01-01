---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a813c5164ed50258204d5f3d85e143288eeeca6580f39f298a056e437a717e72
title: Set Up Connected Assets in Manufacturing Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_connected_assets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_connected_assets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f3a76cce8a43848ee5e37379f58dea7888d035bd407e39a4b86e68024b403927
description: "Connected Assets lets manufacturers act on telematics data from the equipment they sell. Detect critical events from assets, such as sensor faults or high ambient temperatures, and automatically take action in Salesforce, analyze asset data in Data Cloud, track asset health scores, and send remote commands to assets. There’s no single setup: you turn on connected services, and then set up each capability that you need."
products:
  - Manufacturing
release: "264"
---
# Set Up Connected Assets in Manufacturing Cloud

Connected Assets lets manufacturers act on telematics data from the equipment they sell. Detect critical events from assets, such as sensor faults or high ambient temperatures, and automatically take action in Salesforce, analyze asset data in Data Cloud, track asset health scores, and send remote commands to assets. There’s no single setup: you turn on connected services, and then set up each capability that you need.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Manufacturing Cloud and the Asset Connected Services Monthly Per Unit Entitlement add-on license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d65688e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d65688e72 ">To turn on Connected Assets features:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65688e72 ">Customize Application AND System Administrator profile</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d65688e72 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65688e72 ">Manage Profiles and Permission Sets</td>

          </tr>
        </tbody>
      </table>

**Use case:** A manufacturer of industrial air compressors streams sensor data from installed units through its telematics provider. When a unit reports an overheating fault, Salesforce creates a case and a record alert for the service team, the unit’s health score drops on its dashboard, and a technician is scheduled before the compressor fails.

1. Review the editions for Connected Assets.
    
    See [Connected Assets Editions](https://help.salesforce.com/s/articleView?id=xcloud.ca_editions.htm&type=5&language=en_US).
2. Make sure that your org has the Asset Connected Services add-on license, and plan how many assets you mark as Connected Services Active. Only active connected assets with the telematics field set to true are considered for orchestration and Connected Assets data.
    
    See [Connected Assets](https://help.salesforce.com/s/articleView?id=xcloud.ca_connected_assets_parent.htm&type=5&language=en_US).
3. Work with your integrations team to connect your telematics provider to Salesforce, for example by using MuleSoft.
    
    See [Actionable Telematics Event Business API and Platform Events](https://help.salesforce.com/s/articleView?id=xcloud.ca_aeo_apis_and_platform_events.htm&type=5&language=en_US).
4. Set up the Connected Assets capabilities that you need.
    
    See [Set Up Actionable Event Orchestration for Connected Assets in Manufacturing Cloud](https://help.salesforce.com/s/articleView?id=ind.mfg_st_set_up_actionable_event_orchestration_for_connected_assets.htm&type=5&language=en_US).
    
    See [Set Up Data Cloud for Connected Assets in Manufacturing Cloud](https://help.salesforce.com/s/articleView?id=ind.mfg_st_set_up_data_cloud_for_connected_assets.htm&type=5&language=en_US).
    
    See [Set Up Proactive Asset Service in Manufacturing Cloud](https://help.salesforce.com/s/articleView?id=ind.mfg_st_set_up_proactive_asset_service.htm&type=5&language=en_US).
    
    See [Set Up Telemetry Definition and Action Management in Manufacturing Cloud](https://help.salesforce.com/s/articleView?id=ind.mfg_st_set_up_telemetry_definition_and_action_management.htm&type=5&language=en_US).
5. (Optional) To service connected assets end to end, set up Asset Service Lifecycle Management.
    
    See [Set Up Asset Service Lifecycle Management in Manufacturing Cloud](https://help.salesforce.com/s/articleView?id=ind.mfg_st_set_up_asset_service_lifecycle_management.htm&type=5&language=en_US).

- **[Set Up Actionable Event Orchestration for Connected Assets in Manufacturing Cloud](https://help.salesforce.com/s/articleView?id=ind.mfg_st_set_up_actionable_event_orchestration_for_connected_assets.htm&release=264.0.0&type=5)**  
    Actionable Event Orchestration processes event data that assets send to Salesforce and runs rules- driven actions, such as creating cases, work orders, asset milestones, and record alerts, by using expression sets or flows. Service teams monitor the records in real time and act on them.
- **[Set Up Data 360 for Connected Assets in Manufacturing Cloud](https://help.salesforce.com/s/articleView?id=ind.mfg_st_set_up_data_cloud_for_connected_assets.htm&release=264.0.0&type=5)**  
    Data Cloud for Connected Assets ingests asset usage and operations data from systems such as telematics providers, harmonizes it in a standard data model, and lets you analyze metrics such as asset lifetime value and case load.
- **[Set Up Proactive Asset Service in Manufacturing Cloud](https://help.salesforce.com/s/articleView?id=ind.mfg_st_set_up_proactive_asset_service.htm&release=264.0.0&type=5)**  
    Proactive Asset Service uses asset data in Data Cloud to calculate asset health scores based on usage, age, and maintenance history, so that service teams can plan maintenance, upgrades, and replacements before assets fail.
- **[Set Up Telemetry Definition and Action Management in Manufacturing Cloud](https://help.salesforce.com/s/articleView?id=ind.mfg_st_set_up_telemetry_definition_and_action_management.htm&release=264.0.0&type=5)**  
    Telemetry Definition and Action Management lets admins define the sensors and actuators of connected assets, and the remote actions that can be sent to them. Customer support reps then launch those actions from an asset record.

#### See Also

- [Connected Assets](https://help.salesforce.com/s/articleView?id=xcloud.ca_connected_assets_parent.htm&type=5&language=en_US)
- [Manage Asset Service](https://help.salesforce.com/s/articleView?id=ind.mfg_asset_console_parent.htm&type=5&language=en_US)