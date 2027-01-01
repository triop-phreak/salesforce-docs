---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3579ad4abcb0b4959c5480a2f2fe5223f493c6dfaa6d298a8c7061ca4bb57664
title: Clone and Activate the Financial Assistance Program Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_financial_assistance_program_update_process_application_form_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_financial_assistance_program_update_process_application_form_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dc88ca5dc03047719eb7239cc9474ccde01cbf8cec6042130b4f5ecb252a7ff9
description: Streamline the process for applying for a financial assistance program and filing an appeal by cloning and activating the Process Application for Financial Assistance Program, and Update the Check Appeal Status and Take Action flows. Simply clone the default flows and activate it.
products:
  - Life Sciences
release: "264"
---
# Clone and Activate the Financial Assistance Program Flows

Streamline the process for applying for a financial assistance program and filing an appeal by cloning and activating the Process Application for Financial Assistance Program, and Update the Check Appeal Status and Take Action flows. Simply clone the default flows and activate it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d244104e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d244104e66 ">To clone and activate the Process Application for Financial Assistance Program
              flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d244104e66 ">
              <p>Manage Financial Assistance Program permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Health Cloud
                Starter permission set OR Health Cloud Foundation permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d244104e66 ">To clone and activate the Check Appeal Status and Take Action flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d244104e66 ">
              <p>Manage Financial Assistance Program permission set</p>
              <p>AND</p>
              <p>Industry Service
                Excellence permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Health Cloud Starter permission set OR
                Health Cloud Foundation permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Clone and activate the Process Application for Financial Assistance Program flow.
    1. From Setup, in the Quick Find box, enter Flows and select it.
    2. Open the Process Application for Financial Assistance Program flow.
    3. In the Flow Builder, click **Save as New Orchestration**.
    4. Enter a flow label, and a description.
    5. Save and activate the new flow.
2. Clone and activate the Check Appeal Status and Take Action flow.
    1. From Setup, in the Quick Find box, enter Flows and select it.
    2. Open the Check Appeal Status and Take Action flow.
    3. In the Flow Builder, click **Save as New Flow**.
    4. Enter a flow label, and a description.
    5. Save and activate the new flow.

#### See Also

- [_Salesforce Help_: Orchestrations](https://help.salesforce.com/s/articleView?id=platform.orchestrator_concept_orchestrations.htm&type=5&language=en_US)
- [Automate Your Business Processes](https://help.salesforce.com/s/articleView?id=platform.orchestrator_flow_orchestrator.htm&language=en_US)
- [Flow Builder for Flow Orchestration](https://help.salesforce.com/s/articleView?id=platform.orchestrator_flow_builder.htm&language=en_US)