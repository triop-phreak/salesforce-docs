---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2d6cdff06a4516f3844af57834ac46d900d0f3f2307d1b9eefdc0eb5d64702a1
title: "Subagent: Self-Service Ordering"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_agent_topic_self_service_ordering.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_agent_topic_self_service_ordering.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 59e3873eb6f5e52ae079fbf69f54dab6ad2538ca784ac94a81d7d9b9e0e318bc
description: Help verified users browse products, build quotes at list price, and place orders.
products:
  - Revenue Cloud
release: "264"
---
# Subagent: Self-Service Ordering

Help verified users browse products, build quotes at list price, and place orders.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Advanced license</a>, Agentforce Service Agent add-on, Einstein Agent User, Customer Community Plus, and Customer Community licenses.</td></tr></tbody></table>

## Subagent Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">API Name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">selfServiceOrdering</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Included actions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_revenue_search_price_products.htm&amp;language=en_US" target="_blank">Search Price Products</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_revenue_get_product_information.htm&amp;language=en_US" target="_blank">Get Product Information</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_revenue_create_quote.htm&amp;language=en_US" target="_blank">Create Quote</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_rev_cloud_add_quotelineitems_to_quote.htm&amp;language=en_US" target="_blank">Add Quote Line Item to Quote</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_revenue_create_order_from_quote.htm&amp;language=en_US" target="_blank">Create Order From Quote</a></p>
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

- The agent is available to customer users in Lightning Experience. Use this Agentforce Service Agent for customer self-service quoting support. For quoting agent for internal users, see [Agentforce for Revenue Quote Management.](https://help.salesforce.com/s/articleView?id=ind.qocal_agentforce_quote_mgmt.htm&language=en_US&type=5)
- The agent supports only one currency in quotes. To provide support for multiple currencies, modify the Add Quote Line Item to Quote flow to check if the Currency ISO Code field is available on the product record. See [Set Up Agentforce for Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.rev_agent_setup.htm&language=en_US&type=5).
- You can modify up to 10 quote line items at a time in an agent request. For example, you can create a quote with 10 quote line items, or add 10 quote line items to an existing quote.
- The agent can create new lines, but it cannot modify existing lines or remove lines.
- Once the escalation is completed or the agent completes the session, the agent will no longer continue to work with the same quote. The customer can restart a session and request a new quote.

## Examples of Utterances Classified to This Subagent

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d110102e190">User Sample Input</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d110102e193">Actions Engaged</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d110102e196">Agent Response</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Sample Input" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d110102e190 ">"Search for laptops."</td>

            <td data-label="Actions Engaged" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d110102e193 ">Search Price Products</td>

            <td data-label="Agent Response" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d110102e196 ">The agent searches the product catalog and returns matching products with their
              list prices.</td>

          </tr>
          <tr class="">
            <td data-label="User Sample Input" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d110102e190 ">"What monitors do you sell?"</td>

            <td data-label="Actions Engaged" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d110102e193 ">Search Price Products</td>

            <td data-label="Agent Response" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d110102e196 ">The agent searches the product catalog and returns matching products with their
              list prices.</td>

          </tr>
          <tr class="">
            <td data-label="User Sample Input" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d110102e190 ">"Show details for the UltraSharp monitor."</td>

            <td data-label="Actions Engaged" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d110102e193 ">Get Product Information</td>

            <td data-label="Agent Response" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d110102e196 ">The agent retrieves the product's details and pricing and presents them to the
              user.</td>

          </tr>
          <tr class="">
            <td data-label="User Sample Input" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d110102e190 ">"Tell me more about QuantumBit Complete Solution."</td>

            <td data-label="Actions Engaged" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d110102e193 ">Get Product Information</td>

            <td data-label="Agent Response" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d110102e196 ">The agent retrieves the product's details and pricing and presents them to the
              user.</td>

          </tr>
          <tr class="">
            <td data-label="User Sample Input" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d110102e190 ">"Can you create a quote and add 5 items of this product to the quote?"</td>

            <td data-label="Actions Engaged" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d110102e193 ">
              <ul>
                <li>Create Quote</li>

                <li>Get Product Information</li>

                <li>Add Quote Line Item To Quote</li>

              </ul>
            </td>

            <td data-label="Agent Response" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d110102e196 ">The agent creates a draft quote and adds 5 units of the specified product to
              it.</td>

          </tr>
          <tr class="">
            <td data-label="User Sample Input" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d110102e190 ">"Add 10 QuantumBit Complete Solution, billed Yearly."</td>

            <td data-label="Actions Engaged" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d110102e193 ">Add Quote Line Item to Quote</td>

            <td data-label="Agent Response" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d110102e196 ">The agent adds the line item to the quote using the Yearly selling
              model.</td>

          </tr>
          <tr class="">
            <td data-label="User Sample Input" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d110102e190 ">"Also add 5 Additional API on a Monthly plan."</td>

            <td data-label="Actions Engaged" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d110102e193 ">Add Quote Line Item to Quote</td>

            <td data-label="Agent Response" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d110102e196 ">The agent adds the line item to the quote using the Monthly selling
              model.</td>

          </tr>
          <tr class="">
            <td data-label="User Sample Input" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d110102e190 ">"Yes, convert this quote to an order."</td>

            <td data-label="Actions Engaged" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d110102e193 ">Create Order From Quote</td>

            <td data-label="Agent Response" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d110102e196 ">The agent confirms with the user, then converts the quote into an
              order.</td>

          </tr>
          <tr class="">
            <td data-label="User Sample Input" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d110102e190 ">"Create an order."</td>

            <td data-label="Actions Engaged" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d110102e193 ">Create Order From Quote</td>

            <td data-label="Agent Response" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d110102e196 ">The agent confirms with the user, then converts the quote into an
              order.</td>

          </tr>
          <tr class="">
            <td data-label="User Sample Input" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d110102e190 ">"Send me the link to my order."</td>

            <td data-label="Actions Engaged" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d110102e193 ">Get Record Link</td>

            <td data-label="Agent Response" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d110102e196 ">The agent generates and returns a navigable link to the order.</td>

          </tr>
          <tr class="">
            <td data-label="User Sample Input" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d110102e190 ">"Where can I view my order?"</td>

            <td data-label="Actions Engaged" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d110102e193 ">Get Record Link</td>

            <td data-label="Agent Response" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d110102e196 ">The agent generates and returns a navigable link to the order.</td>

          </tr>
        </tbody>
      </table>