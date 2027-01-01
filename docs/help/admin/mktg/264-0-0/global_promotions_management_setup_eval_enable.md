---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2d543b3b160d1e4f0d5a996d7088660bb155c8cc22ac517531ca90b425061bec
title: Turn On Promotion Evaluation and Execution
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/global_promotions_management_setup_eval_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_setup_eval_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3f9ab9dea86885816dfa8435fb7a02fbd9dba4bb0c30b1fcced0f95a069650c3
description: Turn on the setting in your org to enable the capabilities of Promotion Evaluation and Execution
products:
  - Marketing
release: "264"
---
# Turn On Promotion Evaluation and Execution

Turn on the setting in your org to enable the capabilities of Promotion Evaluation and Execution

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Real-Time Offer Management</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d9662e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9662e68 ">To enable Promotion Evaluation and Execution:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9662e68 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Here’s the list of changes that reflect in the org after you turn on Promotion Evaluation and Execution.

 
| CHANGE | PURPOSE |
| --- | --- |
| The Promotion Console is updated | Marketing managers can use the Promotion Console tab to configure promotion evaluation and execution. |
| Parent groups are automatically created for each Global Promotions Management rule library. Promotions are further categorized into groups based on their application at line, cross line, and cart level | Marketing managers can associate the promotions they want to evaluate with the same rule library. Then, they can select the evaluation methods for each promotion subgroup based on their company's requirement. |

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-real_time_offer_management-264-0-0-production-enus/3de1e6f1-c2af-42fc-92e6-b7ccb393f1a5/images/icon_important.png)

Important To view, update, or delete Promotion Execution Evaluation Group and Promotion Execution Evaluation Group Item records, turn on Promotion Evaluation and Execution. Salesforce doesn’t provide access to those objects when this setting is turned off.

Promotions work differently depending on whether Promotion Evaluation and Execution is turned on or not.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d9662e153">Feature</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d9662e156">Restrictions for Promotions</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d9662e153 ">Promotion templates</td>

            <td data-label="Restrictions for Promotions" class="slds-cell-wrap" style="vertical-align:top;" headers="d9662e156 ">
              <ul>
                <li>Spend X, Get Discounted Combo + Rewards template isn't available.</li>

                <li>A promotion can only have one rule.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d9662e153 ">Promotion limits</td>

            <td data-label="Restrictions for Promotions" class="slds-cell-wrap" style="vertical-align:top;" headers="d9662e156 ">Marketing managers can't add any limits to the promotions.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d9662e153 ">Promotion's rule eligibility criteria</td>

            <td data-label="Restrictions for Promotions" class="slds-cell-wrap" style="vertical-align:top;" headers="d9662e156 ">
              <ul>
                <li>Marketing managers can only add two conditions in the rule eligibility criteria. A
                  Custom Template rule can consist of three conditions, including the aggregate
                  conditions.</li>

                <li>If a free product is added as a reward:<ul>
                    <li>Marketing managers can add only one condition in the rule eligibility criteria. For,
                      custom templates marketing maangers can add two conditions.</li>

                    <li>Marketing managers can only add one eligible product or category in the rule when the
                      rule uses the Buy X, Get Discount on Y + Rewards template.</li>

                  </ul>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d9662e153 ">Promotions' target audience</td>

            <td data-label="Restrictions for Promotions" class="slds-cell-wrap" style="vertical-align:top;" headers="d9662e156 ">Rewards across promotion rules must be offered to the same audience</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d9662e153 ">Promotion rewards</td>

            <td data-label="Restrictions for Promotions" class="slds-cell-wrap" style="vertical-align:top;" headers="d9662e156 ">
              <ul>
                <li>Marketing managers can only add two rewards to a promotion rule</li>

                <li>Marketing managers can't create promotions that offer discounted combos or discounts
                  with a price override.</li>

                <li>The promotions can offer discounts either at the cart-level or at the line-level.</li>

                <li> Marketing managers can't create line level promotion rules that offer discounts on the
                  combined price of line items.</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-real_time_offer_management-264-0-0-production-enus/3de1e6f1-c2af-42fc-92e6-b7ccb393f1a5/images/icon_note.png)

Note When you enable Promotion Evaluation and Execution, promotions that were created with restricted capabilities are deactivated. To reactivate these promotions, marketing managers must remove the restricted capabilities.

1. From Setup, in the Quick Find box, enter Global Promotions Management Settings, and then select **Global Promotions Management Settings**.
2. Turn on Promotion Evaluation and Execution.
3. Click **OK**.
4. [Turn on Pricing from Pricing Settings.](https://help.salesforce.com/s/articleView?id=ind.pricing_turn_on_salesforce_pricing.htm&language=en_US)