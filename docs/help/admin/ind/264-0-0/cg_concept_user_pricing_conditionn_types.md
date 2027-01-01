---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d062df261e517b915cf8104769c71cf19e48b890b04e4f75d825ceb9e6757fb2
title: Penny Perfect Pricing Condition Types (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_concept_user_pricing_conditionn_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_concept_user_pricing_conditionn_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9a89f37cfc62acaf8b53a96554f574299c61be9f71e9afb3889dee71d41b7e71
description: You can create different pricing conditions to define various pricing scenarios.
products:
  - Consumer Goods
release: "264"
---
# Penny Perfect Pricing Condition Types (Enhanced Model)

You can create different pricing conditions to define various pricing scenarios.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
              <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled
            </p>
          </td>

        </tr>
      </tbody>
    </table>

Price

Calculates the base prices for products.

    
| Quantity | Condition Type | Condition Value | Condition Formula | Condition Result |
| --- | --- | --- | --- | --- |
| 10 | Base Price | 10 | Quantity x Condition Value | 10 x 10 = 100 |

Amount

Calculates fixed discounts or surcharges per order item.

    
| Quantity | Condition Type | Condition Value | Condition formula | Condition Result |
| --- | --- | --- | --- | --- |
| 10 | Amount | \-0.5 | Quantity x Condition Value | 10 x -0.5 = -5 |

Percentage

Calculates percentage discounts or surcharges based on the current total value or the condition result of a previous calculation step.

     
| Quantity | Total | Condition Type | Condition Value | Condition formula | Condition Result |
| --- | --- | --- | --- | --- | --- |
| 10 | 90 | Percentage Discount | \-10 | Total x (Condition Value / 100) | 90 x (-10/100) = 90 x -0.1 = -9 |

Flat Rate

Gives all products a uniform and flat rate and are distributed among all order items. Applies only to item and header levels that are used to calculate discounts or surcharges independent of product quantity and amount.

  
| Condition Type | Condition Value | Condition Result |
| --- | --- | --- |
| Flat Rate | \-10 | \-10 |

Last Valid Value (LVV)

Saves a current total value in a calculation step of the calculation schema. The subtotal takes only the current total value and stores the value in the condition result of the calculation step. This value is useful for calculating calculation step percentage discounts based on a subtotal, such as tax calculation based on order position value without discounts.

    
| Quantity | Condition Type | Condition Value | condition formula | Condition Result |
| --- | --- | --- | --- | --- |
| 10 | Base Price | 10 | Quantity x Condition Value | 10 x 10 = 100 |
| 10 | Special Price | 9 | Quantity x Condition Value | 10 x 9 = 90 |
| 10 | Effective Price (LVV) | — | — | 90 |

Minimum

Saves the smallest result of several calculation steps in a separate calculation step of the calculation schema.<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:16.666666666666664%">
            <col style="width:16.666666666666664%">
            <col style="width:16.666666666666664%">
            <col style="width:16.666666666666664%">
            <col style="width:16.666666666666664%">
            <col style="width:16.666666666666664%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d85601e286">Quantity </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d85601e288">Condition Type</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d85601e290">StepReference</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d85601e292">Condition Value</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d85601e294">condition formula</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d85601e296">Condition Result</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Quantity" class="slds-cell-wrap" style="vertical-align:top;" headers="d85601e286 ">10</td>
              <td data-label="Condition Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d85601e288 ">Base Price</td>
              <td data-label="StepReference" class="slds-cell-wrap" style="vertical-align:top;" headers="d85601e290 ">—</td>
              <td data-label="Condition Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d85601e292 ">10</td>
              <td data-label="condition formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d85601e294 ">Quantity x Condition Value</td>
              <td data-label="Condition Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d85601e296 ">10 x 10 = 100</td>
            </tr>
            <tr class="">
              <td data-label="Quantity" class="slds-cell-wrap" style="vertical-align:top;" headers="d85601e286 ">10</td>
              <td data-label="Condition Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d85601e288 ">Special Price</td>
              <td data-label="StepReference" class="slds-cell-wrap" style="vertical-align:top;" headers="d85601e290 ">—</td>
              <td data-label="Condition Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d85601e292 ">9</td>
              <td data-label="condition formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d85601e294 ">Quantity x Condition Value</td>
              <td data-label="Condition Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d85601e296 ">
                <p style="margin-bottom:0;">10 x 9 = 90</p>
              </td>
            </tr>
            <tr class="">
              <td data-label="Quantity" class="slds-cell-wrap" style="vertical-align:top;" headers="d85601e286 ">10</td>
              <td data-label="Condition Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d85601e288 ">Effective Price (Minimum)</td>
              <td data-label="StepReference" class="slds-cell-wrap" style="vertical-align:top;" headers="d85601e290 ">1–2</td>
              <td data-label="Condition Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d85601e292 ">—</td>
              <td data-label="condition formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d85601e294 ">—</td>
              <td data-label="Condition Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d85601e296 ">90</td>
            </tr>
          </tbody>
        </table>

Maximum

Saves the biggest result of several calculation steps in a separate calculation step of the calculation schema.<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:16.666666666666664%">
            <col style="width:16.666666666666664%">
            <col style="width:16.666666666666664%">
            <col style="width:16.666666666666664%">
            <col style="width:16.666666666666664%">
            <col style="width:16.666666666666664%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d85601e358">Quantity</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d85601e360">Condition Type</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d85601e362">StepReference</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d85601e364">Condition Value</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d85601e366">condition formula</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d85601e368">Condition Result</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Quantity" class="slds-cell-wrap" style="vertical-align:top;" headers="d85601e358 ">10</td>
              <td data-label="Condition Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d85601e360 ">Base Price</td>
              <td data-label="StepReference" class="slds-cell-wrap" style="vertical-align:top;" headers="d85601e362 ">—</td>
              <td data-label="Condition Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d85601e364 ">10</td>
              <td data-label="condition formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d85601e366 ">Quantity x Condition Value</td>
              <td data-label="Condition Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d85601e368 ">
                <p style="margin-bottom:0;">10 x 10 = 100</p>
              </td>
            </tr>
            <tr class="">
              <td data-label="Quantity" class="slds-cell-wrap" style="vertical-align:top;" headers="d85601e358 ">10</td>
              <td data-label="Condition Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d85601e360 ">Special Price</td>
              <td data-label="StepReference" class="slds-cell-wrap" style="vertical-align:top;" headers="d85601e362 ">—</td>
              <td data-label="Condition Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d85601e364 ">9</td>
              <td data-label="condition formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d85601e366 ">Quantity x Condition Value</td>
              <td data-label="Condition Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d85601e368 ">
                <p style="margin-bottom:0;">10 x 9 = 90</p>
              </td>
            </tr>
            <tr class="">
              <td data-label="Quantity" class="slds-cell-wrap" style="vertical-align:top;" headers="d85601e358 ">10</td>
              <td data-label="Condition Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d85601e360 ">Effective Price (Maximum)</td>
              <td data-label="StepReference" class="slds-cell-wrap" style="vertical-align:top;" headers="d85601e362 ">1–2</td>
              <td data-label="Condition Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d85601e364 ">—</td>
              <td data-label="condition formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d85601e366 ">—</td>
              <td data-label="Condition Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d85601e368 ">100</td>
            </tr>
          </tbody>
        </table>

Summation

Saves the sum of several calculation steps in a separate calculation step of the calculation schema.

    
| Quantity | Condition Type | Step Reference | Condition Value | ConditionResult |
| --- | --- | --- | --- | --- |
| 10 | Discount1 | — | \-1 | \-10 |
| 10 | Discount2 | — | \-2 | \-20 |
| 10 | Discount3 | — | \-0.5 | \-5 |
| 10 | Total Discount (SUM) | 1–3 | — | \-35 |

Add Free Item

Determines and adds free items to an order.

Multi Buy

Adds free items per piece multiple times. For example, buy X and get Y free promotions.

User Exit Only

Defines various types of user exits to skip or modify a calculation step or condition result.