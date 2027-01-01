---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f11369cc1ea9aa2faad0fe8921f151514e61e712b349b4ee515d8b2afbc86ad7
title: Clone and Activate the Report and Replace Cards Salesforce Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_activate_report_and_replace_cards_salesforce_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_activate_report_and_replace_cards_salesforce_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ff66b4e408defa444542c34e9da05cc1ef1fe2f2b0ad8565bf0d8504f3981414
description: Use the Process Report and Replace Cards Request Salesforce Flow Orchestration to show your users the step-by-step instructions to submit a Report and Replace Cards request for a client. You can customize the flow to meet your business needs.
products:
  - Financial Services
release: "264"
---
# Clone and Activate the Report and Replace Cards Salesforce Flow

Use the Process Report and Replace Cards Request Salesforce Flow Orchestration to show your users the step-by-step instructions to submit a Report and Replace Cards request for a client. You can customize the flow to meet your business needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d219647e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d219647e38 ">To activate the Report and Replace Cards flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d219647e38 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

The Process Report and Replace Cards Request Orchestration notifies the account that a Report and Replace Cards request was made and attempts to process the request. If the attempt is successful, the orchestration closes the associated case and notifies the account. If the attempt fails, the orchestration notifies the case owner.

You can customize and add the Process Report and Replace Cards Request Orchestration to the Report and Replace Cards service process.

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Click **New Flow**.
3. Click **Use a Template**.
4. Click **All + Templates** and select **Flow Orchestration**.
5. Select the **Process Report and Replace Cards Request** Orchestration and click **Create**.
6. Save your changes.
    1. Enter a label for the orchestration and a description.
    2. Enter ProcRptAndReplCrdRqst as the API name for the orchestration.
    3. Save your changes.
7. Refresh the Process Report and Replace Cards Request orchestration page.
8. Save and activate the Report and Replace Cards Flow Orchestration.

#### See Also

- [Flow Builder](https://help.salesforce.com/s/articleView?id=platform.flow.htm&type=5&language=en_US)
- [Customize What Happens When a Flow Fails](https://help.salesforce.com/s/articleView?id=platform.flow_build_logic_fault.htm&type=5&language=en_US)