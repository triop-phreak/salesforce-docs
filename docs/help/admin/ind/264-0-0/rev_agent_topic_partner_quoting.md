---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1b3c3015293ba4c2855ef9a71fa323c6b3137c37f828fc8ebce92d65f6b7d627
title: "Subagent: Partner Quoting"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_agent_topic_partner_quoting.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_agent_topic_partner_quoting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6f7b87e0390bb3ff771c59bbabea1c61d03464eec6b35d954fab8170b33676d3
description: Help partners create sales quotes from opportunities, apply discounts to quote line items, search the product catalog, and view an account’s existing assets.
products:
  - Revenue Cloud
release: "264"
---
# Subagent: Partner Quoting

Help partners create sales quotes from opportunities, apply discounts to quote line items, search the product catalog, and view an account’s existing assets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Advanced license</a>, Agentforce Service Agent add-on, and Partner Community licenses.</td></tr></tbody></table>

## Subagent Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">API Name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">partnerQuoting</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Included actions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_revenue_get_open_oppty_for_partner.htm&amp;language=en_US" target="_blank">Get Open Opportunities For Partner</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_rev_cloud_create_initial_quote.htm&amp;language=en_US" target="_blank">Create Initial Quote</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_rev_cloud_apply_discount_to_quotelineitem.htm&amp;language=en_US" target="_blank">Apply Discount To Quote Line Item</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_rev_cloud_add_quotelineitems_to_quote.htm&amp;language=en_US" target="_blank">Add Quote To Quote Line Item</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_rev_cloud_query_quote_line_items.htm&amp;language=en_US" target="_blank">Query Quote Line Items</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_get_record_details.htm&amp;language=en_US" target="_blank">Get Record Details</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_rev_qocal_get_product_selling_model_for_products.htm&amp;language=en_US" target="_blank">Get Product Selling Models for
                  Products</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_rev_qocal_get_account_assets.htm&amp;language=en_US" target="_blank">Get Account Assets</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_revenue_search_price_products.htm&amp;language=en_US" target="_blank">Search Price Products</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_revenue_get_product_information.htm&amp;language=en_US" target="_blank">Get Product Information</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_revenue_create_order_from_quote.htm&amp;language=en_US" target="_blank">Create Order from Quote</a></p>
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_revenue_get_record_link.htm&amp;language=en_US" target="_blank">Get Record Link</a></p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td>

            <td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.rev_agent_setup.htm&amp;language=en_US" target="_blank">Set Up Agentforce for Revenue Cloud</a></td>

          </tr>
        </tbody>
      </table>

Considerations

- The agent is available to customer users in Lightning Experience. Use this Agentforce Service Agent for partner quoting support. For quoting agent for internal users, see [Agentforce for Revenue Quote Management.](https://help.salesforce.com/s/articleView?id=ind.qocal_agentforce_quote_mgmt.htm&language=en_US&type=5)
- The agent supports only one currency in quotes. To provide support for multiple currencies, modify the Add Quote Line Item to Quote flow to check if the Currency ISO Code field is available on the product record. See [Set Up Agentforce for Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.rev_agent_setup.htm&language=en_US&type=5).
- The agent can’t modify, cancel, or delete an order after it creates it.
- Assets are looked up only by the account ID on the opportunity that the partner selected.
- You can modify up to 10 quote line items at a time in an agent request. For example, you can create a quote with 10 quote line items, add 10 quote line items to an existing quote, or apply a discount on 10 quote line items in a single request.
- The agent can create new lines, but it cannot modify existing lines or remove lines.
- Quotes are created against opportunities or directly against accounts. Products are not carried forward from the opportunity.
- Product configuration beyond default configurations is not yet supported via the agent.

## Examples of Utterances Classified to This Subagent

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d61846e231">User Sample Input</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d61846e234">Actions Engaged</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d61846e237">Agent Response</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Sample Input" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d61846e231 ">"Fetch me open opportunities for Acme."</td>

            <td data-label="Actions Engaged" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d61846e234 ">Get Open Opportunities For Partner</td>

            <td data-label="Agent Response" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d61846e237 ">The agent searches the partner's open opportunities and returns the ones that match.</td>

          </tr>
          <tr class="">
            <td data-label="User Sample Input" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d61846e231 ">"Create a quote for Acme."</td>

            <td data-label="Actions Engaged" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d61846e234 ">
              <ul>
                <li>Get Open Opportunities For Partner</li>

                <li>Create Initial Quote</li>

              </ul>
            </td>

            <td data-label="Agent Response" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d61846e237 ">The agent retrieves the partner's open opportunities and presents them for the user to choose from and then creates an initial quote for the partner user.</td>

          </tr>
          <tr class="">
            <td data-label="User Sample Input" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d61846e231 ">"Start a quote for the Acme 600 opportunity."</td>

            <td data-label="Actions Engaged" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d61846e234 ">
              <ul>
                <li>Get Open Opportunities For Partner</li>

                <li>Create Initial Quote</li>

              </ul>
            </td>

            <td data-label="Agent Response" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d61846e237 ">The agent searches the partner's open opportunities and returns the ones that match and then creates an initial quote for the partner user.</td>

          </tr>
          <tr class="">
            <td data-label="User Sample Input" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d61846e231 ">"Yes, use that opportunity to create the quote."</td>

            <td data-label="Actions Engaged" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d61846e234 ">Create Initial Quote</td>

            <td data-label="Agent Response" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d61846e237 ">The agent creates a draft quote using the selected account, opportunity, or both.</td>

          </tr>
          <tr class="">
            <td data-label="User Sample Input" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d61846e231 ">"Create the quote for Acme."</td>

            <td data-label="Actions Engaged" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d61846e234 ">Create Initial Quote</td>

            <td data-label="Agent Response" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d61846e237 ">The agent creates a draft quote using the selected account, opportunity, or both.</td>

          </tr>
          <tr class="">
            <td data-label="User Sample Input" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d61846e231 ">"Discount the docking stations by 15%."</td>

            <td data-label="Actions Engaged" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d61846e234 ">Apply Discount to Quote Line Item</td>

            <td data-label="Agent Response" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d61846e237 ">The agent applies a 15% discount to the specified quote line item.</td>

          </tr>
          <tr class="">
            <td data-label="User Sample Input" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d61846e231 ">"Apply a 10% discount to the QuantumBit Complete Solution line."</td>

            <td data-label="Actions Engaged" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d61846e234 ">Apply Discount to Quote Line Item</td>

            <td data-label="Agent Response" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d61846e237 ">The agent applies the discount to the specified quote line item.</td>

          </tr>
          <tr class="">
            <td data-label="User Sample Input" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d61846e231 ">"Add 100 ProBook 450 units to the quote at a 10% discount"</td>

            <td data-label="Actions Engaged" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d61846e234 ">
              <ul>
                <li>Add Quote Line Item to Quote</li>

                <li>Apply Discount to Quote Line Item</li>

              </ul>
            </td>

            <td data-label="Agent Response" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d61846e237 ">The agent adds the specified line item to the quote.</td>

          </tr>
          <tr class="">
            <td data-label="User Sample Input" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d61846e231 ">"Also add 10 docking stations."</td>

            <td data-label="Actions Engaged" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d61846e234 ">Add Quote Line Item to Quote</td>

            <td data-label="Agent Response" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d61846e237 ">The agent adds the specified line item to the quote.</td>

          </tr>
          <tr class="">
            <td data-label="User Sample Input" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d61846e231 ">"What line items are on this quote?"</td>

            <td data-label="Actions Engaged" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d61846e234 ">Query Quote Lines</td>

            <td data-label="Agent Response" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d61846e237 ">The agent retrieves the quote's line items and lists their names and quantities.</td>

          </tr>
          <tr class="">
            <td data-label="User Sample Input" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d61846e231 ">"Show me the QuantumBit Complete Solution line on the quote."</td>

            <td data-label="Actions Engaged" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d61846e234 ">Query Quote Lines</td>

            <td data-label="Agent Response" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d61846e237 ">The agent searches the quote's line items and returns the ones that match.</td>

          </tr>
          <tr class="">
            <td data-label="User Sample Input" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d61846e231 ">"What billing options are available for QuantumBit Complete Solution?"</td>

            <td data-label="Actions Engaged" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d61846e234 ">Get Product Selling Model for Products</td>

            <td data-label="Agent Response" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d61846e237 ">The agent retrieves the product's available selling models and returns them.</td>

          </tr>
          <tr class="">
            <td data-label="User Sample Input" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d61846e231 ">"Can I get an additional API billed monthly?"</td>

            <td data-label="Actions Engaged" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d61846e234 ">
              <ul>
                <li>Get Product Selling Model for Products</li>

                <li>Add Quote Line Item to Quote</li>

              </ul>
            </td>

            <td data-label="Agent Response" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d61846e237 ">The agent retrieves the product's available selling models and returns them.</td>

          </tr>
          <tr class="">
            <td data-label="User Sample Input" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d61846e231 ">"Search for laptops."</td>

            <td data-label="Actions Engaged" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d61846e234 ">Search Price Products</td>

            <td data-label="Agent Response" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d61846e237 ">The agent searches the product catalog and returns matching products with their list prices.</td>

          </tr>
          <tr class="">
            <td data-label="User Sample Input" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d61846e231 ">"What products do you have for networking?"</td>

            <td data-label="Actions Engaged" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d61846e234 ">Search Price Products</td>

            <td data-label="Agent Response" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d61846e237 ">The agent searches the product catalog and returns matching products with their list prices.</td>

          </tr>
          <tr class="">
            <td data-label="User Sample Input" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d61846e231 ">"Tell me more about the ProBook 450."</td>

            <td data-label="Actions Engaged" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d61846e234 ">Get Product Information</td>

            <td data-label="Agent Response" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d61846e237 ">The agent retrieves the product's details and pricing and presents them to the user.</td>

          </tr>
          <tr class="">
            <td data-label="User Sample Input" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d61846e231 ">"Show details for the first two products."</td>

            <td data-label="Actions Engaged" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d61846e234 ">Get Product Information</td>

            <td data-label="Agent Response" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d61846e237 ">The agent retrieves the product's details and pricing and presents them to the user.</td>

          </tr>
          <tr class="">
            <td data-label="User Sample Input" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d61846e231 ">"Show this account's Active assets."</td>

            <td data-label="Actions Engaged" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d61846e234 ">Get Account Assets</td>

            <td data-label="Agent Response" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d61846e237 ">The agent retrieves the account's assets and returns the ones with Active status.</td>

          </tr>
          <tr class="">
            <td data-label="User Sample Input" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d61846e231 ">"What renewable assets does Acme have?"</td>

            <td data-label="Actions Engaged" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d61846e234 ">Get Account Assets</td>

            <td data-label="Agent Response" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d61846e237 ">The agent retrieves the account's assets and returns the ones eligible for renewal.</td>

          </tr>
          <tr class="">
            <td data-label="User Sample Input" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d61846e231 ">"Send me the link to the quote."</td>

            <td data-label="Actions Engaged" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d61846e234 ">Get Record Link</td>

            <td data-label="Agent Response" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d61846e237 ">The agent generates and returns a navigable link to the quote.</td>

          </tr>
          <tr class="">
            <td data-label="User Sample Input" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d61846e231 ">"Give me a link to that order."</td>

            <td data-label="Actions Engaged" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d61846e234 ">Get Record Link</td>

            <td data-label="Agent Response" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d61846e237 ">The agent generates and returns the Experience Cloud detail link for the order.</td>

          </tr>
          <tr class="">
            <td data-label="User Sample Input" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d61846e231 ">"What's the quote total?"</td>

            <td data-label="Actions Engaged" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d61846e234 ">Get Record Details</td>

            <td data-label="Agent Response" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d61846e237 ">The agent retrieves the quote's details and returns the total.</td>

          </tr>
          <tr class="">
            <td data-label="User Sample Input" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d61846e231 ">"How much does the quote come to now?"</td>

            <td data-label="Actions Engaged" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d61846e234 ">Get Record Details</td>

            <td data-label="Agent Response" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d61846e237 ">The agent retrieves the quote's details and presents a summary.</td>

          </tr>
          <tr class="">
            <td data-label="User Sample Input" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d61846e231 ">"Place the order."</td>

            <td data-label="Actions Engaged" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d61846e234 ">Create Order From Quote</td>

            <td data-label="Agent Response" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d61846e237 ">The agent presents a final order summary, confirms with the user, and creates the order.</td>

          </tr>
          <tr class="">
            <td data-label="User Sample Input" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d61846e231 ">"Yes, convert this quote to an order."</td>

            <td data-label="Actions Engaged" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d61846e234 ">Create Order From Quote</td>

            <td data-label="Agent Response" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d61846e237 ">The agent confirms with the user, then converts the quote into an order.</td>

          </tr>
        </tbody>
      </table>