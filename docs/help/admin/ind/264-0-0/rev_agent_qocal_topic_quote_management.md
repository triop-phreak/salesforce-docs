---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3cc2bfbd203bca3c27a7c1b3545c17256cd26eab3520e2e305a34cad26f81cea
title: "Subagent: Quote Management"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_agent_qocal_topic_quote_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_agent_qocal_topic_quote_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cf9f247546dd4a53c920a79a072a55026abcc6ef12c497b78a427661cb5cf6d4
description: Create and modify quotes and their quote line items in Revenue Cloud.
products:
  - Revenue Cloud
release: "264"
---
# Subagent: Quote Management

Create and modify quotes and their quote line items in Revenue Cloud.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Advanced license</a> with the Agentforce Employee Agent add-on.</td></tr></tbody></table>

## Topic Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">API Name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">quoteManagement</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Included Revenue Actions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_rev_cloud_add_quotelineitems_to_quote.htm&amp;language=en_US" target="_blank">Add Quote Line Item to Quote</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_rev_cloud_apply_discount_to_quotelineitem.htm&amp;language=en_US" target="_blank">Apply Discount To Quote Line Item</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_rev_cloud_create_amendment_quote.htm&amp;language=en_US" target="_blank">Create Amendment Quote</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_rev_cloud_create_initial_quote.htm&amp;language=en_US" target="_blank">Create Initial Quote</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_rev_qocal_create_renewal_quote.htm&amp;language=en_US" target="_blank">Create Renewal Quote</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_rev_qocal_get_account_assets.htm&amp;language=en_US" target="_blank">Get Account Assets</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_rev_qocal_get_product_selling_model_for_products.htm&amp;language=en_US" target="_blank">Get Product Selling Model for Products</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_rev_cloud_query_quote_line_items.htm&amp;language=en_US" target="_blank">Query Quote Line Items (Beta)</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_rev_qocal_update_quote_details.htm&amp;language=en_US" target="_blank">Update Quote Details</a></p>
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_rev_qocal_update_quote_line_item_details.htm&amp;language=en_US" target="_blank">Update Quote Line Item Details</a></p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Included Platform Actions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_get_record_details.htm&amp;language=en_US" target="_blank">Get Record Details</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_identify_object_by_name.htm&amp;language=en_US" target="_blank">Identify Object by Name</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_identify_record_by_name.htm&amp;language=en_US" target="_blank">Identify Record by Name</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_query_records.htm&amp;language=en_US" target="_blank">Query Records</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_summarize_record.htm&amp;language=en_US" target="_blank">Summarize Record</a></p>
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_update_record.htm&amp;language=en_US" target="_blank">Update Record</a></p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td>

            <td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.rev_agent_setup.htm&amp;type=5&amp;language=en_US" target="_blank">Set Up Agentforce for Revenue Cloud</a></td>

          </tr>
        </tbody>
      </table>

## Considerations

- The agent is available to authenticated users in Lightning Experience. Customers can use [Agentforce for Self-Service Quoting Community](https://help.salesforce.com/s/articleView?id=ind.rev_agent_self_service_quoting_community.htm&type=5&language=en_US) and partners can use [Agentforce for Partner Quoting Community](https://help.salesforce.com/s/articleView?id=ind.rev_agent_partner_quoting_agent.htm&type=5&language=en_US) .
- The agent supports only one currency in quotes. To provide support for multiple currencies, modify the Add QuoteLineItem to Quote flow to check if the Currency ISO Code field is available on the product record. See [Set Up Agentforce for Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.rev_agent_setup.htm&type=5&language=en_US).
- You can modify up to 10 quote line items at a time in an agent request. For example, you can create a quote with 10 quote line items, add 10 quote line items to an existing quote, or apply a discount on 10 quote line items in a single request.

## Examples of Utterances Classified to This Subagent

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d189945e253">user Sample input</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d189945e256">Actions Engaged</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d189945e259">agent response</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="user Sample input" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d189945e253 ">“Add three units of QuantumBit Gold Platform to the Cloud Kicks Technology
              quote.”</td>

            <td data-label="Actions Engaged" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d189945e256 ">
              <ul>
                <li>Identify Record By Name</li>

                <li>Get Product Selling Model for Products</li>

                <li>Add Quote Line Item to Quote</li>

              </ul>
            </td>

            <td data-label="agent response" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d189945e259 ">The agent retrieves the default product selling model for QuantumBit Gold
              Platform and then confirms with the user if it can add the product to the Cloud
              Kicks Technology quote. After adding the product, the agent shares the link to the
              updated quote for the user to view or modify manually.</td>

          </tr>
          <tr class="">
            <td data-label="user Sample input" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d189945e253 ">“Apply a discount to API Access so it’s sold at 60% of list price.”</td>

            <td data-label="Actions Engaged" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d189945e256 ">
              <ul>
                <li>Identify Record By Name</li>

                <li>Query Quote Line Items (Beta)</li>

                <li>Apply Discount to Quote Line Item</li>

              </ul>
            </td>

            <td data-label="agent response" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d189945e259 ">The agent calculates the discount percentage or amount for the product to be
              sold at 60% of list price and then updates the price fields.</td>

          </tr>
          <tr class="">
            <td data-label="user Sample input" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d189945e253 ">“Create an amendment quote for Acme for both Laptop Bag and Mouse starting on
              5/12 for -1 unit?”</td>

            <td data-label="Actions Engaged" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d189945e256 ">
              <ul>
                <li>Identify Record By Name</li>

                <li>Create Amendment Quote</li>

              </ul>
            </td>

            <td data-label="agent response" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d189945e259 ">The agent creates an amendment quote for Acme with the updated product details,
              reducing their quantity by one and modifying their start date to 5/12.</td>

          </tr>
          <tr class="">
            <td data-label="user Sample input" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d189945e253 ">“Update the quote status under Acme to Accepted.”</td>

            <td data-label="Actions Engaged" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d189945e256 ">
              <ul>
                <li>Identify Record By Name</li>

                <li>Update Quote Details</li>

              </ul>
            </td>

            <td data-label="agent response" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d189945e259 ">The agent updates the status of the quote associated with Acme to
              Accepted.</td>

          </tr>
          <tr class="">
            <td data-label="user Sample input" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d189945e253 ">“Sync Acme quote to its opportunity.”</td>

            <td data-label="Actions Engaged" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d189945e256 ">
              <ul>
                <li>Get Record Details</li>

                <li>Update Record Fields</li>

              </ul>
            </td>

            <td data-label="agent response" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d189945e259 ">The agent syncs the Acme quote to its related opportunity.</td>

          </tr>
          <tr class="">
            <td data-label="user Sample input" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d189945e253 ">“Unsync Acme quote to its opportunity.”</td>

            <td data-label="Actions Engaged" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d189945e256 ">
              <ul>
                <li>Get Record Details</li>

                <li>Update Record Fields</li>

              </ul>
            </td>

            <td data-label="agent response" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d189945e259 ">The agent stops syncing the Acme quote to its related opportunity.</td>

          </tr>
        </tbody>
      </table>