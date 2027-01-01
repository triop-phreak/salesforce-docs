---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fa9b3605c21f2b5fe1cfebf1e7edc58346393fe12d87ee20502458b3dea43a02
title: Use a Record-Triggered Flow to Automate Actions when a Prediction Changes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_ai_record_triggered_flow_predictions.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_ai_record_triggered_flow_predictions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 00cf2009c9f4ba034c79a6b999cc9211259ac13267b907472061ad9fb528abb3
description: Automatically perform actions when a record is created, updated, or deleted. Let's look at how to use a flow to create actions when a prediction score on a case updates and it exceeds the threshold, indicating a case escalation.
products:
  - Data 360
release: "264"
---
# Use a Record-Triggered Flow to Automate Actions when a Prediction Changes

Automatically perform actions when a record is created, updated, or deleted. Let's look at how to use a flow to create actions when a prediction score on a case updates and it exceeds the threshold, indicating a case escalation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d73829e55">USER PERMISSIONS
              NEEDED</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="USER PERMISSIONS NEEDED" class="slds-cell-wrap" style="vertical-align:top;" headers="d73829e55 ">Allow users to manage models in AI Models</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d73829e55 ">Enables you to create, update, and delete models in AI Models.</td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d73829e85">PERMISSION SETS </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="PERMISSION SETS" class="slds-cell-wrap" style="vertical-align:top;" headers="d73829e85 ">Data Cloud Architect</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d73829e85 ">Admin-level access to all AI Models features, including the ability to create,
              update, delete, and activate models.</td>

          </tr>
          <tr class="">
            <td data-label="PERMISSION SETS" class="slds-cell-wrap" style="vertical-align:top;" headers="d73829e85 ">Data Cloud User</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d73829e85 ">Restricted access to use a model, including getting predictions and
              improvements derived from a model.</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Flows, and then select it.
2. Create a flow from scratch. Flow Builder launches.
3. Create a record-triggered flow.
4. Define the flow's object, trigger, and conditions. To queue records for processing even if there are system delays, choose an asynchronous path.
    
    ![Record-triggered flow displaying the configuration options to get started.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_ai_use_record_triggered_flow_start.png)
    
    For example, you initiate the flow only for cases that are eligible for platinum support.
5. To assign values to variables in the flow, add the **Assignment** element.
    
    ![Record-triggered flow displaying the Assignment element.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_ai_use_record_triggered_flow_assignment.png)
    
    For example, to update values for a case record, specify the case record variable.
6. To get data from an object and the inputs required to run the model, add the **Get Records** element.
    
    ![Record-triggered flow displaying the Get Records element.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_ai_use_record_triggered_flow_get_records.png)
    
    For example, get account records associated with a case using the Account ID.
7. Add the **Action** element, and choose the predictive model that you want to use. Search for your model by its name or location in the Data Cloud action category.
    
    ![Record-triggered flow displaying the Action elements to add your inputs.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_ai_use_record_triggered_flow_action_inputs.png)
    
    For example, "Predicted Case Escalation" to predict the likelihood of a case escalation.
8. In the model inspector, get your model’s prediction threshold from AI Models.
    
    ![AI Models model inspector showing the prediction threshold.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_ai_use_record_triggered_flow_case_escalation_threshold.png)
9. Use the **Decision** element to add possible outcomes.
    
    ![Record-triggered flow displaying the Decision element.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_ai_use_record_triggered_flow_decision.png)
    
    For example, if a case is likely to escalate, specify a Predict Case Escalation and the prediction score threshold. A record must exceed this value to initiate possible actions.
10. To receive notifications, add the **Notify** element.
    
    For example, email the account team handling the case on what measures to take to resolve the escalation.
11. Save the flow.
    
    ![Record-triggered flow for a case escalation.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_ai_use_record_triggered_flow_case_escalation.png)
12. After you test the flow, activate it.
    
    You can now automatically initiate actions when a prediction score changes on your case record.

#### See Also

- [_Salesforce Help_: Provided Flow Core Actions](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_list.htm&type=5&language=en_US)
- [_Salesforce Help_: Data-Cloud Triggered Flow](https://help.salesforce.com/s/articleView?id=platform.flow_concepts_trigger_data_cloud.htm&type=5&language=en_US)
- [_Salesforce Help_: Flow Types](https://help.salesforce.com/s/articleView?id=platform.flow_concepts_type.htm&type=5&language=en_US)
- [_Trailhead_: Flow Builder Basics](https://trailhead.salesforce.com/content/learn/modules/flow-basics?trail_id=build-flows-with-flow-builder)
- [_Trailhead_: Record Triggered Flows](https://trailhead.salesforce.com/content/learn/modules/record-triggered-flows)