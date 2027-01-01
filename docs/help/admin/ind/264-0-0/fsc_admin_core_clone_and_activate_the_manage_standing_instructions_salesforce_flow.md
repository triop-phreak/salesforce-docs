---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 78c408dd7d1defda42dbb3567bda3e52ceee43b680f59f1264e88c1c03348fe1
title: Clone and Activate the Manage Standing Instructions Salesforce Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_clone_and_activate_the_manage_standing_instructions_salesforce_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_clone_and_activate_the_manage_standing_instructions_salesforce_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ef46e35840ec789f16078fa04100bb440b40b25c92b5b2b6f26db1c89048b9b8
description: Use the Process Manage Standing Instructions Request Salesforce Flow Orchestration to show your users the step-by-step instructions to submit a Manage Standing Instructions request for a client. You can customize the flow to meet your business needs.
products:
  - Financial Services
release: "264"
---
# Clone and Activate the Manage Standing Instructions Salesforce Flow

Use the Process Manage Standing Instructions Request Salesforce Flow Orchestration to show your users the step-by-step instructions to submit a Manage Standing Instructions request for a client. You can customize the flow to meet your business needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d303476e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d303476e38 ">To activate the Manage Standing Instructions flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d303476e38 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

The Process Manage Standing Instructions Request Orchestration notifies the account that the Manage Standing Instructions request was made and attempts to process the request. If the attempt is successful, the orchestration closes the associated case and notifies the account. If the attempt fails, the orchestration notifies the case owner.

You can customize and add the Process Manage Standing Instructions Request Orchestration to the Standing Instructions service process.

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Click **New Flow**.
3. Click **Use a Template**.
4. Click **All + Templates** and select **Flow Orchestration**.
5. Select the **Process Manage Standing Instructions Request** Orchestration and click **Create**.
6. Save your changes.
    1. Enter a label for the orchestration and a description.
    2. Enter ProcMngStndInstrRqst as the API name for the orchestration.
    3. Save your changes.
7. Refresh the Process Manage Standing Instructions Request orchestration page.
8. Save and activate the Manage Standing Instructions Flow Orchestration.

#### See Also

- [Flow Builder](https://help.salesforce.com/s/articleView?id=platform.flow.htm&type=5&language=en_US)
- [Customize What Happens When a Flow Fails](https://help.salesforce.com/s/articleView?id=platform.flow_build_logic_fault.htm&type=5&language=en_US)