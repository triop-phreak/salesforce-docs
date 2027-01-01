---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 72404ed6061a6b5b6f7c50062a181a8d40360b5c70a60f82451c72e2d3e19a16
title: Set Up Contextual Alerts in Financial Services Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_contextual_alerts_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_contextual_alerts_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 05d3b65b0077b87d1fed56b9a1d98389d3af25f4586cc4f67169ce36d4b2b4ca
description: Set up record alerts, explore preconfigured contextual alerts, create Data 360 actions, and create a Contextual Alerts Orchestration record.
products:
  - Financial Services
release: "264"
---
# Set Up Contextual Alerts in Financial Services Cloud

Set up record alerts, explore preconfigured contextual alerts, create Data 360 actions, and create a Contextual Alerts Orchestration record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d31118e71">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31118e71 ">To set up Contextual Alerts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31118e71 ">
              <p>Financial Services Cloud Extension permission set</p>
              <p>OR</p>
              <p>FSC
                Sales&nbsp;permission set</p>
              <p>OR&nbsp;</p>
              <p>FSC Service permission
                set</p>
              <p>AND</p>
              <p>Data Cloud org: Data Cloud Admin permission
                set</p>
              <p>AND</p>
              <p>Actionable Event Orchestration Designer permission
                set</p>
              <p>AND</p>
              <p>Context Service Admin permission set</p>
              <p>AND</p>
              <p>Rule
                Engine Designer permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">OmniStudio Admin permission
                set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Set up record alerts and Record Alert Actionable Target object for contextual alerts on the Record Alerts Flexcard.
    1. [Set Up Record Alerts](https://help.salesforce.com/s/articleView?id=ind.record_alerts_set_up.htm&language=en_US).
    2. To view contextual actions on the record alerts Flexcard, in Setup, edit a profile and give it access to the Record Alert Actionable Target object.
    3. In Tab Settings, set the tab visibility for Record Alert Actionable Target.
    4. In Standard Object Permissions, set permissions for Record Alert Actionable Target, and save your changes.
2. In [Contextual Alerts Library](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_contextual_alerts_library.htm&language=en_US), determine which contextual alerts you want to activate.
3. Provide a holistic financial picture of clients to your underwriters, insurance agents, and wealth advisors by using data from Data 360 and Financial Services Cloud.
    1. [Set Up Data 360 for Financial Services Cloud](https://help.salesforce.com/s/articleView?id=ind.fsc_data_cloud_set_up_data_cloud.htm&language=en_US).
    2. [Create a Data Action Target in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_data_actions.htm&language=en_US).
    3. [Create a Data Action in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_create_a_data_action_in_customer_data_platform.htm&language=en_US) by using the data action target that you created.
        
        When you create the action, use the Calculated Insight object type.
4. Activate the Create Actionable Orchestration Source Event flow for all contextual alerts.
    
    The flow connects
    
    Data 360
    
    to the event orchestration.
    
    1. In Setup, find and select **Flow**, and then select **Create Actionable Orchestration Source Event** flow.
    2. In flow builder, click **Save as New Flow**, enter a name and a description for the flow, and then click **Activate**.
5. Create an actionable event orchestration for contextual alerts.
    1. In Setup, find and select ​​**Actionable Event Orchestration Settings**, and then turn on **Actionable Event Orchestration**.
    2. To create an Actionable Event Orchestration record, in Setup, find and select **Contextual Alerts**.
    3. In the Set Up an Event Orchestration section, click **Create Actionable Event Orchestration**.
        
        The Contextual Alerts Orchestration record is created with the subtype, execution procedure, context definition, and mapping needed for contextual alerts.
    4. To view the actionable event orchestration record that you created, go to the Actionable Event Orchestration home page.

#### See Also

- [Actionable Event Orchestration Setup for Connected Assets](https://help.salesforce.com/s/articleView?id=xcloud.ca_aeo_setup.htm&language=en_US)
- [Business Rules Engine](https://help.salesforce.com/s/articleView?id=ind.business_rules_engine.htm&language=en_US)
- [Build a Flow](https://help.salesforce.com/s/articleView?id=platform.flow_build.htm&language=en_US)
- [Context Service](https://help.salesforce.com/s/articleView?id=ind.context_service.htm&language=en_US)