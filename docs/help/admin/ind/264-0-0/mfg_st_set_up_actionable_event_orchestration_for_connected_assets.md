---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8046139f47193002f0953bc25201ca53596c278b44c48f8f84de9eca8e8bf82f
title: Set Up Actionable Event Orchestration for Connected Assets in Manufacturing Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_st_set_up_actionable_event_orchestration_for_connected_assets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_st_set_up_actionable_event_orchestration_for_connected_assets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 99b8449af7e1914febea8045071c70e5862aaac77645c710b28f7b2a63f5555c
description: Actionable Event Orchestration processes event data that assets send to Salesforce and runs rules- driven actions, such as creating cases, work orders, asset milestones, and record alerts, by using expression sets or flows. Service teams monitor the records in real time and act on them.
products:
  - Manufacturing
release: "264"
---
# Set Up Actionable Event Orchestration for Connected Assets in Manufacturing Cloud

Actionable Event Orchestration processes event data that assets send to Salesforce and runs rules- driven actions, such as creating cases, work orders, asset milestones, and record alerts, by using expression sets or flows. Service teams monitor the records in real time and act on them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Manufacturing Cloud and the Actionable Asset Event Orchestration Limit usage-based entitlement</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d81938e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d81938e72 ">To design orchestrations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d81938e72 ">Actionable Event Orchestration Designer, Context Service Admin, and Rule Engine Designer permission sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d81938e72 ">To track orchestration runs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d81938e72 ">Actionable Event Orchestration Runtime, Context Service Runtime, and Rule Engine Runtime permission sets</td>

          </tr>
        </tbody>
      </table>

**Use case:** A compressor must be serviced every 5,000 hours. The telematics provider sends a maintenance event at 4,500 hours, and the orchestration checks whether the unit was already serviced. If not, it creates a record alert on the asset so that the service agent can contact the customer.

1. Turn on Actionable Event Orchestration, Event Orchestration Decision Table, and Context Definitions, and assign the designer and runtime permission sets. Give runtime users at least Read access on cases, asset milestones, and record alerts.
    
    See [Actionable Event Orchestration Setup Workflow for Connected Assets](https://help.salesforce.com/s/articleView?id=xcloud.ca_aeo_workflow.htm&type=5&language=en_US).
2. Make sure that your org has the Actionable Asset Event Orchestration Limit entitlement. For the Manufacturing usage type, you can run up to 300 orchestrations per month for connected assets, split equally between expression-set-based and flow-based orchestrations.
    
    See [Actionable Event Orchestration Setup Workflow for Connected Assets](https://help.salesforce.com/s/articleView?id=xcloud.ca_aeo_workflow.htm&type=5&language=en_US).
3. Bring event data into Salesforce by using the Actionable Telematics Event Business API or platform events.
    
    See [Actionable Telematics Event Business API and Platform Events](https://help.salesforce.com/s/articleView?id=xcloud.ca_aeo_apis_and_platform_events.htm&type=5&language=en_US).
4. Create a context definition for the event data, and extend the Filter and Match Actionable Event Orchestrations decision table to match event types to orchestrations.
    
    See [Context Definitions for Actionable Event Orchestrations for](https://help.salesforce.com/s/articleView?id=xcloud.ca_aeo_context_definition.htm&type=5&language=en_US).
    
    See [Filter and Match Actionable Event Orchestrations Decision Table for](https://help.salesforce.com/s/articleView?id=xcloud.ca_aeo_decision_table.htm&type=5&language=en_US).
5. Create actionable event types and subtypes for the events that you want to act on.
    
    See [Create Actionable Event Types and Subtypes for Connected Assets](https://help.salesforce.com/s/articleView?id=xcloud.ca_aeo_type_subtype.htm&type=5&language=en_US).
6. Create the orchestrations, by using execution procedures for simple record creation and updates, or flows for more complex processes.
    
    See [Create an Actionable Event Orchestration for Connected Assets](https://help.salesforce.com/s/articleView?id=xcloud.ca_aeo_create_orchestration.htm&type=5&language=en_US).
    
    See [Create an Execution Procedure for Actionable Events for Connected](https://help.salesforce.com/s/articleView?id=xcloud.ca_aeo_execution_procedure.htm&type=5&language=en_US).
    
    See [Set Up Flow-Based Orchestrations for Connected Assets](https://help.salesforce.com/s/articleView?id=xcloud.ca_aeo_design_templates_setup.htm&type=5&language=en_US).

#### See Also

- [Set Up Connected Assets in Manufacturing Cloud](https://help.salesforce.com/s/articleView?id=ind.mfg_connected_assets.htm&type=5&language=en_US)
- [Actionable Telematics Framework for Connected Assets](https://help.salesforce.com/s/articleView?id=xcloud.ca_aeo_actionable_event_orchestration_parent.htm&type=5&language=en_US)
- [Key Components of Actionable Event Orchestration for Connected Assets](https://help.salesforce.com/s/articleView?id=xcloud.ca_aoe_components.htm&type=5&language=en_US)