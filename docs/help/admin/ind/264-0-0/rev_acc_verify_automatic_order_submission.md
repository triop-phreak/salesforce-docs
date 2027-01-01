---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e369811242a89f49db6c95d854f3b78b0bc17b21b608514395cd967dee2dada7
title: Verify Automatic Order Submission
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_acc_verify_automatic_order_submission.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_acc_verify_automatic_order_submission.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5c0de86ff4c8dc4828da350d3753dd6fcc7d27f47628115174f1a6f6c634a980
description: Activate a test order and confirm that Dynamic Revenue Orchestrator (DRO) starts decomposition and creates a fulfillment plan.
products:
  - Revenue Cloud
release: "264"
---
# Verify Automatic Order Submission

Activate a test order and confirm that Dynamic Revenue Orchestrator (DRO) starts decomposition and creates a fulfillment plan.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:49.504950495049506%">
          <col style="width:50.495049504950494%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d208606e83">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d208606e83 ">To submit orders to Dynamic Revenue Orchestrator and call the invocable
              actions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d208606e83 ">Submit Transaction User</td>

          </tr>
        </tbody>
      </table>

Use a sandbox order with configured products and an Application Usage Assignment for `RevenueLifecycleManagement`. Make sure that Dynamic Revenue Orchestrator is on and the Submit Order to DRO on Activation flow are active.

1. Open the test order and change its status to Activated.
2. Save your changes without submitting the order manually.
    
    Review the order's decomposition details and fulfillment plan. Verify that the submission succeeds, creates the expected plan, and doesn't create a duplicate plan.
3. Update another editable field on the activated order and save your changes.

Successful submission starts fulfillment. It doesn't confirm that all fulfillment steps are complete. If no plan appears, review the flow's activation state, the order's application usage assignment, and the submission result before trying again.

#### See Also

- [Order Submission to Dynamic Revenue Orchestrator](https://help.salesforce.com/s/articleView?id=ind.qocal_order_submission_for_fulfillment.htm&language=en_US)