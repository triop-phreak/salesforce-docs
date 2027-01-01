---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6dec9ffcd7faf06ec544cda8c7dad10c1bb739306763d57839baa5f49d3d829e
title: Clone the Notify Travel Plans Salesforce Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_clone_and_activate_the_notify_travel_plans_salesforce_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_clone_and_activate_the_notify_travel_plans_salesforce_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 565d468ad6526164988f51d18a055ba3b55e7c7c586f06e1b946ba1dbd9375da
description: Show your users the step-by-step instructions to submit a Notify Travel Plans request for a client. You can customize the flow to meet your business needs.
products:
  - Financial Services
release: "264"
---
# Clone the Notify Travel Plans Salesforce Flow

Show your users the step-by-step instructions to submit a Notify Travel Plans request for a client. You can customize the flow to meet your business needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d221752e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d221752e57 ">To clone the Notify Travel Plans flow:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d221752e57 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

The Process Notify Travel Plans orchestration notifies the account that a travel notification request was made and attempts to process the request. If the attempt is successful, the orchestration closes the associated case and notifies the account. If the attempt fails, the orchestration notifies the case owner.

You can customize and add the Process Notify Travel Plans orchestration to the Notify Travel Plans service process.

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Click **New Flow**.
3. Click **Use a Template**.
4. Select **Flow Orchestration Templates** from the list.
5. Select the **Process Notify Travel Plans** orchestration and click **Create**.
6. Save your changes.
    1. Enter a label and a description for the orchestration.
    2. Enter ProcNotifyTrvlPlans as the API name for the orchestration.
    3. Save your changes.
7. Refresh the Process Notify Travel Plans orchestration page.
8. Save and activate the Notify Travel Plans Flow orchestration.

#### See Also

- [Salesforce Help: Flow Builder](https://help.salesforce.com/s/articleView?id=platform.flow.htm&type=5&language=en_US)
- [Salesforce Help: Customize What Happens When a Flow Fails](https://help.salesforce.com/s/articleView?id=platform.flow_build_logic_fault.htm&type=5&language=en_US)