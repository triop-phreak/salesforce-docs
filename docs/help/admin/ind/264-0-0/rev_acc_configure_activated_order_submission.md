---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ee67844a3e0d0cd348fd2a019349b71b138c6c2cc6b69621cfa6af4d6c3eb015
title: Configure the Submit Order to DRO on Activation Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_acc_configure_activated_order_submission.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_acc_configure_activated_order_submission.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c78c21d6d210553d43ce4e3857bee3dce3ae510169d1f533ef9c6f666ab09177
description: Review the installed flow's activation conditions, order eligibility, and submission action before using automatic submission.
products:
  - Revenue Cloud
release: "264"
---
# Configure the Submit Order to DRO on Activation Flow

Review the installed flow's activation conditions, order eligibility, and submission action before using automatic submission.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d115265e79">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d115265e79 ">To edit and activate flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d115265e79 ">Manage Flow</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d115265e79 ">To submit orders to Dynamic Revenue Orchestrator and call the invocable actions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d115265e79 ">Submit Transaction User</td>

          </tr>
        </tbody>
      </table>

After installing the Activated Order Submission bundle, complete Dynamic Revenue Orchestrator (DRO) setup, and confirm that your test order has an Application Usage Assignment for `RevenueLifecycleManagement`. Also review existing order-activation automation in the sandbox. If another flow automatically submits the same orders, choose one submission path and deactivate or adjust the overlapping automation.

1. From Setup, in the Quick Find box, enter `Flows`, and then select **Flows**.
2. Open the Submit Order to DRO on Activation flow installed by the bundle.
3. In Flow Builder, review the Start element and make sure that the flow runs after an order is updated rather than on every update to an activated order.
4. Verify that the eligibility check identifies Revenue Cloud orders before submission.
    
    Make sure that the action uses the triggering order's ID and the Default fulfillment priority.
5. If you change the flow, save it as a new version and test it in the sandbox.
6. If the version that you plan to use isn't active, activate it.

Retain the setting that runs the flow only when an order is updated to meet the entry conditions. Before adding business-specific validation or fault handling, review how the changes affect order activation and fulfillment.

#### See Also

- [Example: Automate Order Submission for Fulfillment](https://help.salesforce.com/s/articleView?id=ind.qocal_example_automate_order_submission_for_fulfillment.htm&language=en_US)