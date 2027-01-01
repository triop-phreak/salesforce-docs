---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 272b7154f63150f0b94eebaa3085ea87c2c0559d98ab8d5958434c1ecdc625ac
title: Clone the Set Up Required Minimum Distribution Salesforce Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_required_minimum_distribution_clone_activate_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_required_minimum_distribution_clone_activate_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6d6a0a43d28ab77969d584c13b8d4326e8661f0c196a414db93b68dd0f6fb4b5
description: Show your users the step-by-step instructions to submit a Set Up Required Minimum Distribution request for a client. Customize the flow to meet your business needs.
products:
  - Financial Services
release: "264"
---
# Clone the Set Up Required Minimum Distribution Salesforce Flow

Show your users the step-by-step instructions to submit a Set Up Required Minimum Distribution request for a client. Customize the flow to meet your business needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d255487e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d255487e57 ">To clone the Set Up Required Minimum Distribution flow:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d255487e57 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

The Process Set Up Reuired Minimum Distribution orchestration notifies the account that a Set Up Reuired Minimum Distribution request was made and attempts to process the request. If the attempt is successful, the orchestration closes the associated case and notifies the account. If the attempt fails, the orchestration notifies the case owner.

Customize and add the Process Set Up Required Minimum Distribution orchestration to the Set Up Required Minimum Distribution service process.

1. Clone the flow.
    1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
    2. Click **New Flow**.
    3. Find and select the **Process Wealth Setup Required Minimum Distribution** orchestration template.
    4. Save your changes.
    5. Enter a label and a description for the orchestration.
    6. Enter WealthSetupRMD as the API name for the orchestration.
    7. Save your changes.
2. Refresh the Process Set Up Required Minimum Distribution orchestration page.
3. Save and activate the Set Up Required Minimum Distribution Flow orchestration.

#### See Also

- [Automate Tasks with Flows](https://help.salesforce.com/s/articleView?id=platform.flow.htm&language=en_US)
- [Customize What Happens When a Flow Fails](https://help.salesforce.com/s/articleView?id=platform.flow_build_logic_fault.htm&language=en_US)