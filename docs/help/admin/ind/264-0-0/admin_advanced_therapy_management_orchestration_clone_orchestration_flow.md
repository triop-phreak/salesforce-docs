---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 70697ecdadc1b7ebff8e381359e0dea6e12e9d377550381e1b87643445354271
title: Clone and Customize the Orchestration Flow in Advanced Therapies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_advanced_therapy_management_orchestration_clone_orchestration_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_advanced_therapy_management_orchestration_clone_orchestration_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 07d9275af8de5777be17ab7d3a60ddda11408f3c09ec3871f8cb0a8fe8af57ee
description: To modify the default configurations and modify the orchestration according to your requirements, clone the Process Advanced Therapy Work Orders orchestration flow. If you want to add your own evaluation flow, you can add it here.
products:
  - Life Sciences
release: "264"
---
# Clone and Customize the Orchestration Flow in Advanced Therapies

To modify the default configurations and modify the orchestration according to your requirements, clone the Process Advanced Therapy Work Orders orchestration flow. If you want to add your own evaluation flow, you can add it here.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d105662e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d105662e66 ">To use Therapy Orchestration:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d105662e66 ">Health Cloud Advanced Therapy Orchestration permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d105662e66 ">To open, edit, or create a flow in Flow Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d105662e66 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Flows and then select **Flows**.
2. Click **Process Advanced Therapy Work Orders**.
3. In Flow Builder, click **Save As**.
4. In the Save as a New Flow window, for **Orchestration Label**, enter a name for your flow.
5. The Orchestration API Name is auto-populated. Make a note of the API name.
6. Save your changes.
7. In the cloned orchestration flow, you can add your own evaluation flow, and change the input values of the **currentWorkOrderStepId** and **associatedOrchestrationStepStatus**. Make these updates in each of the 10 Complete Therapy Work Order Step \[x\] step resources.
8. Save your changes.
9. In App Launcher, find and select **Work Procedure**.
10. Select the appropriate work procedure record.
11. In the Associated Flow Orchestrator Name field, enter the API name of the new flow.
12. Save your changes.

#### See Also

- [_Salesforce Help_: Flow Builder](https://help.salesforce.com/s/articleView?id=platform.flow.htm&type=5&language=en_US)