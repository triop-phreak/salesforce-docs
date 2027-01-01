---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d31e8c04a383157459253a9d5539c46bb6d25d840fd46e09f9c7fad2b8097fcb
title: "Example: Quote Transition from Submitted to Approved"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_admin_example_quote_transition.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_admin_example_quote_transition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ce5af466b591e49922ed28a6ab3ce6de90fc6a4cad7a4272612e7ebeb385f590
description: This example shows how an admin can configure conditions to transition a quote from Submitted to either Approved or Underwriter Review.
products:
  - Insurance
release: "264"
---
# Example: Quote Transition from Submitted to Approved

This example shows how an admin can configure conditions to transition a quote from Submitted to either Approved or Underwriter Review.

![underwriting rule example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/underwriting_example.png)

To turn on the transition from Submitted to Approved, the admin sets up a rule with these conditions on the Auto Vehicle product. The admin can use Business Rules Engine or the Constraint Rules Engine to define the rule.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d120511e52">Engine Type</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d120511e55">Stage Transition</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d120511e58">Product Criteria</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d120511e61">Action</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Engine Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d120511e52 ">Business Rules Engine</td>

          <td data-label="Stage Transition" class="slds-cell-wrap" style="vertical-align:top;" headers="d120511e55 ">Submitted to Approved</td>

          <td data-label="Product Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d120511e58 ">
            <p>Driver Accidents Less than 3</p>
            <p>AND</p>
            <p style="margin-bottom:0;">Risk Category Equals High</p>
          </td>

          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d120511e61 ">
            <p>True evaluation: Move the quote to the Approved stage and send email.</p>
            <p style="margin-bottom:0;">False evaluation: Move quote to Underwriter Review stage.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Engine Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d120511e52 ">Constraint Rules Engine</td>

          <td data-label="Stage Transition" class="slds-cell-wrap" style="vertical-align:top;" headers="d120511e55 ">Submitted to Approved</td>

          <td data-label="Product Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d120511e58 ">
            <p>Constraint model evaluates:</p>
            <p>Driver Accidents &lt; 3</p>
            <p>AND</p>
            <p style="margin-bottom:0;">Risk Category = High</p>
          </td>

          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d120511e61 ">
            <p>True evaluation: Move the quote to the Approved stage and send email.</p>
            <p style="margin-bottom:0;">False evaluation: Move quote to the Underwriter Review stage.</p>
          </td>

        </tr>
      </tbody>
    </table>

When insurance reps trigger the product underwriting rule:

- If the product meets the criteria and satisfies the condition logic for the rule group, the quote transitions to the Approved stage. The rule triggers the confirmation email to users.
- If the product doesn't meet the criteria, the rule initiates a flow that transitions the quote to the Underwriter Review stage.

Both the rule engines produce the same outcome. While Business Rules Engine uses the inline condition builder, the Constraint Rules Engine uses rules in the constraint model.