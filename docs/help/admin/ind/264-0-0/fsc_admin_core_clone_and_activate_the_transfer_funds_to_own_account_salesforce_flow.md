---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 696cdff6290f57c0f62aca176c4290c916565942c35c1d627070090125f50f24
title: Clone and Activate the Transfer Funds to Own Account Salesforce Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_clone_and_activate_the_transfer_funds_to_own_account_salesforce_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_clone_and_activate_the_transfer_funds_to_own_account_salesforce_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: af369c834b231ba572b089742afb546cb7ddbd3328c55ae554e9ae5940f1be4e
description: Use the Process Transfer Funds to Own Account Request Salesforce Flow Orchestration to show your users the step-by-step instructions to submit a Transfer Funds to Own Account request for a client. You can customize the flow to meet your business needs.
products:
  - Financial Services
release: "264"
---
# Clone and Activate the Transfer Funds to Own Account Salesforce Flow

Use the Process Transfer Funds to Own Account Request Salesforce Flow Orchestration to show your users the step-by-step instructions to submit a Transfer Funds to Own Account request for a client. You can customize the flow to meet your business needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d115705e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d115705e38 ">To activate the Transfer Funds to Own Account flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d115705e38 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

The Process Transfer Funds to Own Account Request Orchestration notifies the account that a Transfer Funds to Own Account request was made and attempts to process the request. If the attempt is successful, the orchestration closes the associated case and notifies the account. If the attempt fails, the orchestration notifies the case owner.

You can customize and add the Process Transfer Funds to Own Account Request Orchestration to the Transfer Funds to Own Account service process.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note The prebuilt configuration for the Transfer Funds to Own Account service process and its fulfillment flow requires the FundTransferRequest object. This object is available only in the FSC Standard objects. If you use the FSC Managed Package objects, the prebuilt template is not supported. Instead, define a custom object for fund transfer requests, and build custom fulfillment flows and Apex integrations. Then, configure a new service process that uses your custom object.

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Click **New Flow**.
3. Click **Use a Template**.
4. Click **All + Templates** and select **Flow Orchestration**.
5. Select the **Process Transfer Funds to Own Account Request** Orchestration and click **Create**.
6. Save your changes.
    1. Enter a label for the orchestration and a description.
    2. Enter ProcTfrFundToOwnAcct as the API name for the orchestration.
    3. Save your changes.
7. Refresh the Process Transfer Funds to Own Account Request orchestration page.
8. Save and activate the Transfer Funds to Own Account Flow Orchestration.

#### See Also

- [Flow Builder](https://help.salesforce.com/s/articleView?id=platform.flow.htm&type=5&language=en_US)
- [Customize What Happens When a Flow Fails](https://help.salesforce.com/s/articleView?id=platform.flow_build_logic_fault.htm&type=5&language=en_US)