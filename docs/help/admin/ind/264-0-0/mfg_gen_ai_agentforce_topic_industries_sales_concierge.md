---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1b0c82a9736cad2cdd529a904df46de4c4cf99543afa98c0f60d21051d38ae2e
title: "Subagent: Industries Sales Concierge"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_gen_ai_agentforce_topic_industries_sales_concierge.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_gen_ai_agentforce_topic_industries_sales_concierge.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8926d659f8a425d698439f5bd4fd406fde63b2496d447bcb289f65ea422c049e
description: Sales representatives in a manufacturing company can use the Industries Sales Concierge subagent to search for products and parts with conversational queries, retrieve pricing, find relevant distributors, capture opportunities and quotes, initiate trade-in appraisals for existing assets, and summarize asset and customer details.
products:
  - Manufacturing
release: "264"
---
# Subagent: Industries Sales Concierge

Sales representatives in a manufacturing company can use the Industries Sales Concierge subagent to search for products and parts with conversational queries, retrieve pricing, find relevant distributors, capture opportunities and quotes, initiate trade-in appraisals for existing assets, and summarize asset and customer details.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Manufacturing add-on license or included in Agentforce 1 Manufacturing Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d23217e67">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23217e67 ">To configure industries concierge subagent:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23217e67 ">Manufacturing Foundation, Criteria-Based Search and Filter, and Partner Lead
            Management</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23217e67 ">To use industries concierge subagent:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23217e67 ">Manufacturing Foundation, Criteria-Based Search and Filter, and Partner Lead
            Management</td>

        </tr>
      </tbody>
    </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Subagent Details">
      <caption>Subagent Details</caption>
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">API Name</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">IndustriesSalesConcierge</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Included Agent Actions</td>

          <td class="slds-cell-wrap" style="vertical-align:top;"><a name="mfg_gen_ai_agentforce_topic_industries_sales_concierge__ul_tzw_dxz_z3c"><!-- --></a>
            <ul id="mfg_gen_ai_agentforce_topic_industries_sales_concierge__ul_tzw_dxz_z3c">
              <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_mfg_get_search_products_and_parts.htm&amp;language=en_US&amp;type=5" target="_blank">Search Product And Parts</a></li>

              <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_mfg_search_dealers_for_products.htm&amp;language=en_US&amp;type=5" target="_blank">Search Dealers for Products</a></li>

              <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_mfg_create_opportunity_with_products_and_preferred_seller.htm&amp;language=en_US&amp;type=5" target="_blank">Create Opportunity with Products and Preferred
                  Seller</a></li>

              <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_mfg_create_quote_from_opportunity.htm&amp;language=en_US&amp;type=5" target="_blank">Create Quote from Opportunity</a></li>

              <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_mfg_create_asset_appraisal.htm&amp;language=en_US&amp;type=5" target="_blank">Create Asset Appraisal</a></li>

              <li><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_draft_or_revise_email.htm&amp;language=en_US&amp;type=5" target="_blank">Draft or Revise Email</a></li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td>

          <td class="slds-cell-wrap" style="vertical-align:top;"><a name="mfg_gen_ai_agentforce_topic_industries_sales_concierge__ul_lry_zwz_z3c"><!-- --></a>
            <ul id="mfg_gen_ai_agentforce_topic_industries_sales_concierge__ul_lry_zwz_z3c">
              <li dir="ltr">Enable Inventory Search and Transfer</li>

              <li><a href="https://help.salesforce.com/s/articleView?id=ind.mfg_manage_dealers_for_manufacturing_products.htm&amp;language=en_US&amp;type=5" target="_blank">Configure the Dealer Product Searchable
                  Field</a></li>

              <li dir="ltr">Create a <a href="https://help.salesforce.com/s/articleView?id=ind.criteria_based_search_filter_enable.htm&amp;language=en_US&amp;type=5" target="_blank">Criteria-Based Search and Filter (CBSF</a>)
                configuration using the Dealer Product Searchable Field</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

## Considerations

- The Seller Product entity determines which dealers offer specific products and is used in search operations. Ensure the Active flag is updated accurately to reflect whether a dealer currently sells a product. Setting this flag incorrectly (for example, marking inactive relationships as active) can increase unnecessary data in the searchable dataset and lead to inaccurate search results.
- In organizations with a high number of dealers or distributors in the same region, it’s recommended to configure a smaller search radius in the Criteria-Based Search and Filter (CBSF) setup. This helps improve performance and ensures more relevant, proximity-based dealer search results.
- [Configure the Dealer Product Searchable Field](https://help.salesforce.com/s/articleView?id=ind.mfg_manage_dealers_for_manufacturing_products.htm&language=en_US&type=5) as the searchable object, to enable agents to find and recommend the right distributors.

## Examples of Utterances That Trigger This Subagent

- “Show me products manufactured by Acme Industries”
- “Find a distributor for this part in Chicago 60601”
- “Search for accessories for this product”
- “Create a quote with a 10% manual discount”
- “This customer wants to trade-in their existing machinery which is in excellent condition”
- “Draft an email to the customer with these quote details”

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_example.png)

Example Here’s how sales representatives at manufacturing companies can generate new sales opportunities for customers and provide personalized customer experiences by using Agentforce.<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:25%">
              <col style="width:25%">
              <col style="width:25%">
              <col style="width:25%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" id="d23217e255"><strong>Instructions</strong></th>
                <th scope="col" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" id="d23217e259"><strong>Example Utterance or User Input</strong></th>
                <th scope="col" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" id="d23217e263"><strong>Agent Response</strong></th>
                <th scope="col" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" id="d23217e267"><strong>Standard Action Engaged</strong></th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Instructions" class="slds-cell-wrap" style="vertical-align:top;" headers="d23217e255 ">Search for specific products or parts.</td>

                <td data-label="Example Utterance or User Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d23217e259 ">"Show me air filters manufactured by Acme Industries"</td>

                <td data-label="Agent Response" class="slds-cell-wrap" style="vertical-align:top;" headers="d23217e263 ">The agent shows a list of products matching the search criteria. </td>

                <td data-label="Standard Action Engaged" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d23217e267 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_mfg_get_search_products_and_parts.htm&amp;type=5&amp;language=en_US" target="_blank">Search Product And Parts</a></td>

              </tr>
              <tr class="">
                <td data-label="Instructions" class="slds-cell-wrap" style="vertical-align:top;" headers="d23217e255 ">Select the relevant product or part.</td>

                <td data-label="Example Utterance or User Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d23217e259 ">"Vortex-900"</td>

                <td data-label="Agent Response" class="slds-cell-wrap" style="vertical-align:top;" headers="d23217e263 ">The agent prompts the user to choose whether to summarize the product, search
                  for related parts, find a preferred distributor, or create an opportunity for
                  it.</td>

              </tr>
              <tr class="">
                <td data-label="Instructions" class="slds-cell-wrap" style="vertical-align:top;" headers="d23217e255 ">Select parts for the product.</td>

                <td data-label="Example Utterance or User Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d23217e259 ">"Search for parts for this product."</td>

                <td data-label="Agent Response" class="slds-cell-wrap" style="vertical-align:top;" headers="d23217e263 ">
                  <p dir="ltr">The agent shows a list of relevant products and parts. </p>
                  <p dir="ltr">Select the required items and enter the quantity for each selected part.
                  </p>
                  <p dir="ltr">You can search for and add multiple products or parts in a single
                    session.</p>
                  <p style="margin-bottom:0;">To ensure the agent can identify these relationships, products and
                    parts must be configured using <a href="https://help.salesforce.com/s/articleView?id=ind.mfg_product_related_component.htm&amp;type=5&amp;language=en_US" target="_blank">Product Related Component</a>. </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Instructions" class="slds-cell-wrap" style="vertical-align:top;" headers="d23217e255 ">Select a preferred distributor for the asset by choosing the action from the
                  recommended actions. Enter the relevant postal code and city name. </td>

                <td data-label="Example Utterance or User Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d23217e259 ">"Find a distributor for the Pressure Valve in Chicago 60601."</td>

                <td data-label="Agent Response" class="slds-cell-wrap" style="vertical-align:top;" headers="d23217e263 ">
                  <p dir="ltr">The agent retrieves a list of distributors from the Dealer Product
                    Searchable Field relevant to the product and location for user selection.</p>
                  <p style="margin-bottom:0;">For distributor search, you must enable <a href="https://help.salesforce.com/s/articleView?id=ind.criteria_based_search_filter_enable.htm&amp;type=5&amp;language=en_US" target="_blank"><u>Criteria-Based Search and Filter (CBSF</u></a>) and <a href="https://help.salesforce.com/s/articleView?id=ind.mfg_manage_dealers_for_manufacturing_products.htm&amp;type=5&amp;language=en_US" target="_blank">configure the Dealer Product Searchable Field</a> as the
                    searchable object.</p>
                </td>

                <td data-label="Standard Action Engaged" class="slds-cell-wrap" style="vertical-align:top;" headers="d23217e267 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_mfg_search_dealers_for_products.htm&amp;type=5&amp;language=en_US" target="_blank">Search Dealers for Products</a></td>

              </tr>
              <tr class="">
                <td data-label="Instructions" class="slds-cell-wrap" style="vertical-align:top;" headers="d23217e255 ">Create a sales opportunity and capture the preferred seller.</td>

                <td data-label="Example Utterance or User Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d23217e259 ">"Create an opportunity for this product"</td>

                <td data-label="Agent Response" class="slds-cell-wrap" style="vertical-align:top;" headers="d23217e263 ">
                  <p dir="ltr">The agent creates an opportunity record with details of the product,
                    associated parts, and the preferred distributor for the selected customer.</p>
                  <p style="margin-bottom:0;">Selecting a preferred seller is optional. An opportunity can be created even if a
                    dealer is not selected.</p>
                </td>

                <td data-label="Standard Action Engaged" class="slds-cell-wrap" style="vertical-align:top;" headers="d23217e267 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_mfg_create_opportunity_with_products_and_preferred_seller.htm&amp;type=5&amp;language=en_US" target="_blank">Create Opportunity with Products and Preferred
                    Seller</a></td>

              </tr>
              <tr class="">
                <td data-label="Instructions" class="slds-cell-wrap" style="vertical-align:top;" headers="d23217e255 ">Generate a quote for the selected opportunity.</td>

                <td data-label="Example Utterance or User Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d23217e259 ">"Create a quote with a 10% manual discount"</td>

                <td data-label="Agent Response" class="slds-cell-wrap" style="vertical-align:top;" headers="d23217e263 ">The agent generates a quote record using the opportunity ID and applies the
                  specified manual discount, asking for confirmation before final creation.</td>

                <td data-label="Standard Action Engaged" class="slds-cell-wrap" style="vertical-align:top;" headers="d23217e267 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_mfg_create_quote_from_opportunity.htm&amp;type=5&amp;language=en_US" target="_blank">Create Quote from Opportunity</a></td>

              </tr>
              <tr class="">
                <td data-label="Instructions" class="slds-cell-wrap" style="vertical-align:top;" headers="d23217e255 ">Initiate a trade-in appraisal for a customer’s existing asset.</td>

                <td data-label="Example Utterance or User Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d23217e259 ">"This customer wants to trade in their existing machinery which is in excellent
                  condition."</td>

                <td data-label="Agent Response" class="slds-cell-wrap" style="vertical-align:top;" headers="d23217e263 ">The agent retrieves a list of assets owned by the customer, prompts for
                  selection and condition, and creates an appraisal and appraisal item record.</td>

                <td data-label="Standard Action Engaged" class="slds-cell-wrap" style="vertical-align:top;" headers="d23217e267 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_mfg_get_assets_for_a_customer.htm&amp;type=5&amp;language=en_US" target="_blank">Get Assets for a Customer</a> and <a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_mfg_create_asset_appraisal.htm&amp;type=5&amp;language=en_US" target="_blank">Create Asset Appraisal</a></td>

              </tr>
              <tr class="">
                <td data-label="Instructions" class="slds-cell-wrap" style="vertical-align:top;" headers="d23217e255 ">Draft an email to the customer with opportunity or quote details.</td>

                <td data-label="Example Utterance or User Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d23217e259 ">"Draft an email to the customer with these quote details"</td>

                <td data-label="Agent Response" class="slds-cell-wrap" style="vertical-align:top;" headers="d23217e263 ">The agent generates a draft email including all relevant opportunity or quote
                  details, ready for review and sending.</td>

                <td data-label="Standard Action Engaged" class="slds-cell-wrap" style="vertical-align:top;" headers="d23217e267 "><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_draft_or_revise_email.htm&amp;type=5&amp;language=en_US" target="_blank">Draft or Revise Email</a></td>

              </tr>
            </tbody>
          </table>