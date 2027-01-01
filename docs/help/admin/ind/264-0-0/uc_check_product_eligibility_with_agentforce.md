---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 12251529bf08d5c680ed6714e058ad979855dba701093776d5a30729734965d3
title: Check Product Eligibility with Agentforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/uc_check_product_eligibility_with_agentforce.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.uc_check_product_eligibility_with_agentforce.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a69ebdb62775c48a40f848a3d53c050ba340af92d80dbc1519d36f9255274914
description: The Check Product Eligibility Agentforce action verifies whether accounts, contacts, and users are eligible for products associated with service processes. The action uses a predefined criteria to assess requestor eligibility. The built-in checks make sure that you offer the right products to the right audience without any human intervention.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Check Product Eligibility with Agentforce

The Check Product Eligibility Agentforce action verifies whether accounts, contacts, and users are eligible for products associated with service processes. The action uses a predefined criteria to assess requestor eligibility. The built-in checks make sure that you offer the right products to the right audience without any human intervention.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Unified Catalog and the Agentforce Employee Agent add-on license.</td></tr></tbody></table>

## Business Use Cases

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d9442e72">Use Case</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d9442e75">How to Achieve It</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d9442e72 ">Customers and employees can self-serve and check product eligibility
              themselves</td>

            <td data-label="How to Achieve It" class="slds-cell-wrap" style="vertical-align:top;" headers="d9442e75 ">
              <p>Deploy the action as part of a subagent on Experience Cloud site pages. The
                action uses the contact, account, or user ID of the logged-in internal employee or
                external customer to identify them and verify product eligibility.</p>
              <p style="margin-bottom:0;">To provide the
                employee or customer's ID to the action, you can retrieve the ID from the employee
                or customer's session ID on the Experience Cloud site.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d9442e72 ">Service reps and request fulfillers can check product eligibility on behalf of
              customers and employees</td>

            <td data-label="How to Achieve It" class="slds-cell-wrap" style="vertical-align:top;" headers="d9442e75 ">Deploy the action as part of a subagent in the org. The action uses the current
              record context to find the user, contact, or account on behalf of whom service reps
              and request fulfillers are verifying product eligibility.</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [_Salesforce Help:_ Unified Catalog | Check Product Eligibility](https://help.salesforce.com/s/articleView?id=ai.agent_ref_check_product_eligibility.htm&language=en_US)