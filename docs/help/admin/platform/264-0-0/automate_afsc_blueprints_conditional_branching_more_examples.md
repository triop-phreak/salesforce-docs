---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7ef6c7cb383f5cea8b0ae38491539769fc740155254b2fa52237819534da2db7
title: More Conditional Branching Examples in Regrello
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_afsc_blueprints_conditional_branching_more_examples.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_afsc_blueprints_conditional_branching_more_examples.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 40c2476399cc014b00c1ad2b8653a4f277ce5bdb5848f9e1141a81ce875ac461
description: Use these examples to see how different field types, operators, and values create branches in a blueprint. Each row shows a condition that you can set on a stage and explains what happens when that condition is met.
products:
  - Cross Cloud
release: "264"
---
# More Conditional Branching Examples in Regrello

Use these examples to see how different field types, operators, and values create branches in a blueprint. Each row shows a condition that you can set on a stage and explains what happens when that condition is met.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="1" style="text-align:left;vertical-align:top;" id="d6749e35">License Required</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="License Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d6749e35 ">
            <p>This feature is a workspace that’s external to your Salesforce org and requires
              a Regrello license. </p>
            <p style="margin-bottom:0;">To purchase a Regrello license, contact your Salesforce account
              executive.</p>
          </td>

        </tr>
      </tbody>
    </table>

## How to Read These Examples

Each example shows a condition that you add to a stage's start settings. When a workflow runs, Regrello checks the condition against the value entered in an earlier stage. If the condition is true, the stage starts. If the condition is false, the stage is skipped.

You can combine multiple conditions with AND or OR logic. When you combine conditions with AND logic, the stage starts only when every condition is true. When you use OR logic, the stage starts when any condition is true.

## Single-Condition Examples

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6749e90"><strong>Field (Type)</strong></th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6749e94"><strong>Operator</strong></th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6749e98"><strong>Value</strong></th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6749e102">
              <p style="margin-bottom:0;"><strong>What the Branch Does</strong></p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field (Type)" class="slds-cell-wrap" style="vertical-align:top;" headers="d6749e90 ">Invoice Amount (Currency)</td>

            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d6749e94 ">is greater than or equal to</td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d6749e98 ">1,000</td>

            <td data-label="What the Branch Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d6749e102 ">Routes high-value invoices to a financial review and executive approval
              path.</td>

          </tr>
          <tr class="">
            <td data-label="Field (Type)" class="slds-cell-wrap" style="vertical-align:top;" headers="d6749e90 ">Risk Level (Single-Select)</td>

            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d6749e94 ">is equal to</td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d6749e98 ">High</td>

            <td data-label="What the Branch Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d6749e102 ">Sends high-risk items through an additional risk assessment stage before
              approval.</td>

          </tr>
          <tr class="">
            <td data-label="Field (Type)" class="slds-cell-wrap" style="vertical-align:top;" headers="d6749e90 ">Requires Legal Review (Checkbox)</td>

            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d6749e94 ">is checked</td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d6749e98 ">—</td>

            <td data-label="What the Branch Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d6749e102 ">Adds a legal review stage when the requester flags the item for legal
              attention.</td>

          </tr>
          <tr class="">
            <td data-label="Field (Type)" class="slds-cell-wrap" style="vertical-align:top;" headers="d6749e90 ">Requested Delivery Date (Date)</td>

            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d6749e94 ">is before or on</td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d6749e98 ">03/01/2026</td>

            <td data-label="What the Branch Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d6749e102 ">Triggers an expedited fulfillment path for orders needed before a specific
              deadline.</td>

          </tr>
          <tr class="">
            <td data-label="Field (Type)" class="slds-cell-wrap" style="vertical-align:top;" headers="d6749e90 ">Approver (Person)</td>

            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d6749e94 ">contains</td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d6749e98 ">Julia Dove</td>

            <td data-label="What the Branch Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d6749e102 ">Routes directly to Julia Dove for final sign-off.</td>

          </tr>
          <tr class="">
            <td data-label="Field (Type)" class="slds-cell-wrap" style="vertical-align:top;" headers="d6749e90 ">Order Quantity (Number)</td>

            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d6749e94 ">is greater than or equal to</td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d6749e98 ">500</td>

            <td data-label="What the Branch Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d6749e102 ">Adds a capacity planning stage for large orders that can affect warehouse
              inventory.</td>

          </tr>
          <tr class="">
            <td data-label="Field (Type)" class="slds-cell-wrap" style="vertical-align:top;" headers="d6749e90 ">Notes (Text)</td>

            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d6749e94 ">is empty</td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d6749e98 ">—</td>

            <td data-label="What the Branch Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d6749e102 ">Skips an optional review stage when no additional notes were provided during
              intake.</td>

          </tr>
        </tbody>
      </table>

## Combined-Condition Examples

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6749e241"><strong>Conditions</strong></th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6749e245"><strong>Logic</strong></th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6749e249">
              <p style="margin-bottom:0;"><strong>What the Branch Does</strong></p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Conditions" class="slds-cell-wrap" style="vertical-align:top;" headers="d6749e241 ">Product Category equals Hazardous Materials AND Insurance Certificate? isn't
              selected</td>

            <td data-label="Logic" class="slds-cell-wrap" style="vertical-align:top;" headers="d6749e245 ">AND</td>

            <td data-label="What the Branch Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d6749e249 ">Routes to a document collection stage only for hazardous products that are
              missing required insurance documentation. Standard products with missing documents
              follow a different path.</td>

          </tr>
          <tr class="">
            <td data-label="Conditions" class="slds-cell-wrap" style="vertical-align:top;" headers="d6749e241 ">Supplier Tier equals New OR Supplier Tier equals Probationary</td>

            <td data-label="Logic" class="slds-cell-wrap" style="vertical-align:top;" headers="d6749e245 ">OR</td>

            <td data-label="What the Branch Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d6749e249 ">Requires a full vendor qualification review for suppliers that haven't yet
              earned preferred status. Either tier triggers the additional review.</td>

          </tr>
        </tbody>
      </table>