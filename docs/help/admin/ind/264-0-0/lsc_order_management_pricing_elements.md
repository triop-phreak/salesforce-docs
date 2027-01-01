---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c3c77e29a47552749094312cdb395df17d149480d2fb58cad7dce6f63d8f51ce
title: Pricing Elements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_order_management_pricing_elements.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_pricing_elements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 857e23bf0b33164b9f8471d766bcecccdbc187b8d16b32dea17330dac82f46be
description: Pricing elements are the fundamental building blocks used to construct a pricing procedure. Use these elements to define how Salesforce calculates and applies prices for quoted orders.
products:
  - Life Sciences
release: "264"
---
# Pricing Elements

Pricing elements are the fundamental building blocks used to construct a pricing procedure. Use these elements to define how Salesforce calculates and applies prices for quoted orders.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_important.png)

Important You can use these pricing elements in any combination of your choice, except Pricing Setting. Pricing setting is the initial element required for any pricing procedure you configure.

To help field reps give manual discounts and free goods from the Quotes page, configure the relevant pricing elements, such as Manual Line Discount or Header-Level Discount Distribution, before adding them to the Quote Line Items page. See [Personalize User Experience](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_personalize_user_experience.htm&release=264.0.0&type=5 "To create an intuitive field rep experience, customize Order Management's visual elements and actions.").

 
| Pricing Element | Description |
| --- | --- |
| Pricing Setting | Serves as the initial element for any pricing procedure. They're used to map common variables in a pricing procedure to context tags. See [Pricing Setting](https://help.salesforce.com/s/articleView?id=ind.pricing_pricing_setting.htm&language=en_US&type=5). |
| List Price | The base price of a product as defined in the active price book. It's the starting point of every pricing calculation. All discounts and adjustments are applied on top of it. See [Fetch the List Price of a Product](https://help.salesforce.com/s/articleView?id=ind.pricing_add_list_price_element.htm&language=en_US&type=5). |
| Volume Discount | A flat percentage discount applied when the ordered quantity meets or exceeds a configured threshold. The same rate applies to the entire quantity after order quantity crosses the threshold. See [Volume and Tier Based Discounts](https://help.salesforce.com/s/articleView?id=ind.pricing_add_volume_discount_element.htm&language=en_US&type=5). |
| Volume Tier Discount | A quantity-based discount where different rates apply to different quantity bands. Units in each tier get the rate for that tier. For example, units 1–10 at 5% off, units 11–20 at 10% off. See [Volume and Tier Based Discounts](https://help.salesforce.com/s/articleView?id=ind.pricing_add_volume_discount_element.htm&language=en_US&type=5). |
| Formula-Based | A calculation element that evaluates a user-defined expression at pricing time. Use this element to configure pricing procedures for free goods. See [Build Pricing Rules with Formula-Based Pricing](https://help.salesforce.com/s/articleView?id=ind.pricing_formula_based_pricing.htm&language=en_US&type=5). |
| Header-Level Discount Distribution | Distributes a discount entered at the quote header level proportionally across individual line items. Uses the Discount Distribution service. A field rep can apply an order-level discount without setting each line manually. See [Discount Distribution Service](https://help.salesforce.com/s/articleView?id=ind.pricing_discount_spread_service.htm&type=5&language=en_US). |
| Manual Line Discount | A discount entered directly by a field rep on a specific quote line item, as either a percentage or a flat amount. To support both modes in the same procedure, include List Group and List Operation elements. These elements determines the adjustment type at run time. See [Manually Discount Product Prices](https://help.salesforce.com/s/articleView?id=ind.pricing_add_manual_discount_element.htm&language=en_US&type=5). |
| List Group and List Operation | Structural elements that group lines and apply list-level operations across them. List Group organizes lines into a set. List Operation performs a calculation or selection across that set. Used together, they support scenarios like determining whether a manual discount is a percentage or a flat amount, or applying a consistent rule across a group of products. See [List Group and List Operation](https://help.salesforce.com/s/articleView?id=ind.pricing_list_group_list_operation.htm&language=en_US&type=5). |
| Assignment | Copies a calculated or static value from one context field to another within the pricing procedure. Used to pass an intermediate result, such as a computed discount rate, into the field the pricing engine uses for its final output. See [Map Context Tag Data Using Assignment Element](https://help.salesforce.com/s/articleView?id=ind.pricing_assignment.htm&language=en_US&type=5). |
| Price Adjustment Matrix (PAM) | Applies condition-based discounts using decision tables. Each table maps a combination of product and customer attributes, such as Brand, Product Category, and Customer Tier, to a discount value. The pricing engine evaluates a field rep's quote against the table at run time and applies the matching discount. Requires the SalesTransactionContext to be extended with the relevant attribute tags before it can evaluate them. See [Dynamic Pricing With Price Adjustment Matrix](https://help.salesforce.com/s/articleView?id=ind.pricing_add_the_price_adjustment_matrix_element.htm&language=en_US&type=5). |

## Components Not Supported Offline

Here's the list of pricing element components that Life Sciences Cloud doesn’t support when offline.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d239321e243">Pricing Element</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d239321e246">Component</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Pricing Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d239321e243 ">Pricing Setting</td>

            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d239321e246 ">Price Propagation</td>

          </tr>
          <tr class="">
            <td data-label="Pricing Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d239321e243 ">List Price</td>

            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d239321e246 ">Procedure Output Resolution</td>

          </tr>
          <tr class="">
            <td data-label="Pricing Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d239321e243 ">Volume Discount</td>

            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d239321e246 ">Contract Pricing and Cumulative Pricing</td>

          </tr>
          <tr class="">
            <td data-label="Pricing Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d239321e243 ">Volume Tier Discount</td>

            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d239321e246 ">Contract Pricing and Cumulative Pricing</td>

          </tr>
          <tr class="">
            <td data-label="Pricing Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d239321e243 ">Price Adjustment Matrix</td>

            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d239321e246 ">
              <ul>
                <li>Procedure Output Resolution</li>

                <li>Contract Pricing</li>

                <li>Decision table rows that use Effective From or Effective
                  To.<div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                    <div class="slds-media slds-media_responsive">
                      <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png" alt="Note"></span></div>
                      <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> On iPad, a Price Adjustment Matrix
                        discount doesn't apply if the matching decision table
                        row has an Effective From or Effective To date set. To
                        apply the discount on iPad, leave these fields blank on
                        that row.</div>
                    </div>
                  </div>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Pricing Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d239321e243 ">Discount Distribution</td>

            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d239321e246 ">Filter Conditions (inline or via decision tables)</td>

          </tr>
          <tr class="">
            <td data-label="Pricing Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d239321e243 ">Across all elements</td>

            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d239321e246 ">Additional Waterfall Variables</td>

          </tr>
        </tbody>
      </table>