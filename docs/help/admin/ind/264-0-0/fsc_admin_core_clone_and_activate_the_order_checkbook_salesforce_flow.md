---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 22f7d25524fb69e5e50bffcc432a0f1455be8774ad44d6dfcf434fde2a0658a7
title: Clone and Activate the Order Checkbook Salesforce Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_clone_and_activate_the_order_checkbook_salesforce_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_clone_and_activate_the_order_checkbook_salesforce_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5a1c97fc5d723f6a40e850e4140ce79bfad26cad061e3ebce9db7e7124f60a76
description: Use the Process Order Checkbook Request Salesforce Flow Orchestration to show your users the step-by-step instructions to submit an Order Checkbook request for a client. You can customize the flow to meet your business needs.
products:
  - Financial Services
release: "264"
---
# Clone and Activate the Order Checkbook Salesforce Flow

Use the Process Order Checkbook Request Salesforce Flow Orchestration to show your users the step-by-step instructions to submit an Order Checkbook request for a client. You can customize the flow to meet your business needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d296160e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d296160e38 ">To activate the Order Checkbook flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d296160e38 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

The Process Order Checkbook Request Orchestration notifies the account that an order checkbook request was made and attempts to process the request. If the attempt is successful, the orchestration closes the associated case and notifies the account. If the attempt fails, the orchestration notifies the case owner.

You can customize and add the Process Order Checkbook Request Orchestration to the Order Checkbook service process.

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Click **New Flow**.
3. Click **Use a Template**.
4. Click **All + Templates** and select **Flow Orchestration**.
5. Select the **Process Order Checkbook Request** Orchestration and click **Create**.
6. Save your changes.
    1. Enter a label for the orchestration and a description.
    2. Enter ProcessOrderChkbkRqst as the API name for the orchestration.
    3. Save your changes.
7. Refresh the Process Order Checkbook Request orchestration page.
8. Save and activate the Order Checkbook Flow Orchestration.

#### See Also

- [Flow Builder](https://help.salesforce.com/s/articleView?id=platform.flow.htm&type=5&language=en_US)
- [Customize What Happens When a Flow Fails](https://help.salesforce.com/s/articleView?id=platform.flow_build_logic_fault.htm&type=5&language=en_US)