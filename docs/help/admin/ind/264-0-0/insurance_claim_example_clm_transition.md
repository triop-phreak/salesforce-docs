---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 86ac5188ae7edcc58172dbb7466b2ea50c9a14c47af6efe212210355314fb68b
title: "Example: Claim Transition from Draft to Payment Processing"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_claim_example_clm_transition.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_claim_example_clm_transition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4b96f576c3704cae834785eb4998cccdc93f53b063740a8319e4260680fcdb71
description: This example demonstrates how a Product Admin can configure conditions to transition a claim from Draft to either Payment Processing or Under Review.
products:
  - Insurance
release: "264"
---
# Example: Claim Transition from Draft to Payment Processing

This example demonstrates how a Product Admin can configure conditions to transition a claim from Draft to either Payment Processing or Under Review.

Scenario: A claim is filed for a damaged vehicle.

Condition: If the Claim Amount < $100, then open Rental Car Collision coverage and change status to 'Payment Processing', else open Rental Car Collision coverage and change status to 'Under Review'.

Automated Actions (if true):

- Open a new claim coverage (Example: Rental Car Collision).
- Send claim evaluation successful email notification.
- Transition the claim's status from Draft to Payment Processing.

Automated Actions (if false):

- Open a new claim coverage (Example: Rental Car Collision).
- Send a claim under review email notification.
- Transition the claim's status from Draft to Under Review.

To enable the transition from Draft to Payment Processing, the Product Admin sets up a rule with these conditions on the Rental Car product:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d178079e78">Stage Transition</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d178079e81">Product Criteria</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d178079e84">Action</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Stage Transition" class="slds-cell-wrap" style="vertical-align:top;" headers="d178079e78 ">Draft to Payment Processing</td>

          <td data-label="Product Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d178079e81 ">
            <p style="margin-bottom:0;">Claim amount &lt; $100</p>
          </td>

          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d178079e84 ">
            <p>True evaluation: Send Email</p>
            <p style="margin-bottom:0;">False evaluation: Move Claim to Under Review stage and send email about moving the
              claim to Under Review stage.</p>
          </td>

        </tr>
      </tbody>
    </table>

When insurance reps trigger the claim workflow rule:

- If the product meets the criteria and satisfies the rule group condition logic, the claim transitions to the Payment Processing stage. The rule triggers the confirmation email to users.
- If the product doesn’t meet the criteria, the rule initiates a flow that transitions the claim to the Under Review stage. Also, the rule triggers an email to the user stating the claim stage change to Under Review.