---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5da7fc7a940bbba8db8edc9df79db6787dc2dca1484ce82a832ce1d6cc2833e5
title: Create an Actionable Event Orchestration for Connected Assets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/ca_aeo_create_orchestration.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.ca_aeo_create_orchestration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 04797217096ce38012cf54d87c80705d6a8261286d55472694f3f631719f8ee4
description: An actionable event orchestration outlines the actions to be taken for events of a specific type and subtype. For example, some actionable event orchestrations are triggered for events of the Asset Health type and the Low Battery Level subtype. Create an actionable event orchestration for a specific event type and subtype, and specify the execution procedure to be launched to perform operations for an event. Specify a context definition and mapping to define the event data that can be used in the execution procedure.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create an Actionable Event Orchestration for Connected Assets

An actionable event orchestration outlines the actions to be taken for events of a specific type and subtype. For example, some actionable event orchestrations are triggered for events of the Asset Health type and the Low Battery Level subtype. Create an actionable event orchestration for a specific event type and subtype, and specify the execution procedure to be launched to perform operations for an event. Specify a context definition and mapping to define the event data that can be used in the execution procedure.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Communications Cloud, Consumer Goods, Energy and Utilities Cloud, Manufacturing Cloud, and Media Cloud. <a href="https://help.salesforce.com/s/articleView?id=xcloud.ca_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Connected Assets features.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d824e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d824e67 ">To create an actionable event orchestration:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d824e67 ">Design Actionable Event Orchestration Processes</td>

          </tr>
        </tbody>
      </table>

When an event of the specified type is shared by an external system, a decision table matches the event type to the corresponding actionable event orchestration record, and the execution procedure is automatically triggered. The context variables in the context definition retrieve the event data to be used in execution procedures.

Make sure that the admin has created a context definition that outlines the structure of the event request payload. To use an expression set as the execution procedure for the orchestration, create an expression set of usage type Actionable Event Orchestration. To use a flow as the execution procedure for the orchestration, create a flow of process type Actionable Event Orchestration.

1. From the App Launcher, find and select **Actionable Event Orchestration**.
2. Click **New**.
3. Enter a name.
    
    The API name is populated automatically.
4. Select an event type.
5. If needed, select an event subtype related to the event type.
6. If needed, select an event category.
7. For Usage Type, select **Manufacturing**.
8. For Execution Procedure Type, select an option.
    - **Expression-Set Based**
    - **Flow-Based**
9. Select an expression set or a flow definition as the execution procedure.
    - If you’re using an expression set as the execution procedure, you can also leave this field blank so that the application automatically creates a procedure. The API name of the actionable event orchestration record is used to name the execution procedure but you can modify it later. Or, select an active expression set of usage type Actionable Event Orchestration.
    - If you’re using a flow as the execution procedure, make sure the process type of the flow is Actionable Event Orchestration, the flow is active, and uses contextId as an input variable.
10. Select a context definition, and if needed, select a context mapping related to the context definition.
11. Mark the record as **Active**.
    
    The related execution procedure must be activated before you activate the actionable event orchestration record.
12. Save your changes.