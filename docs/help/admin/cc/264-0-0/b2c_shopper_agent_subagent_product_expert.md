---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6f9a96974327146ed7852c992dc6127c23592674b476c5fbe19f8af3e27b3ce3
title: B2C Shopper Agent | Product Expert Subagent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_shopper_agent_subagent_product_expert.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_shopper_agent_subagent_product_expert.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a06b6377ab4c363d685fffe948a740dbf537ff18a5547c39b411ce479e50776e
description: Handles all product-related requests, such as browsing, searching, recommendations, comparisons, and product questions. It searches the catalog and looks up detailed product information as needed.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# B2C Shopper Agent | Product Expert Subagent

Handles all product-related requests, such as browsing, searching, recommendations, comparisons, and product questions. It searches the catalog and looks up detailed product information as needed.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:27.247956403269757%">
          <col style="width:35.42234332425068%">
          <col style="width:37.32970027247956%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d137628e40">Subagent Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d137628e43">Subagent Handles</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d137628e46">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Subagent Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d137628e40 "><code>product_expert</code></td>

            <td data-label="Subagent Handles" class="slds-cell-wrap" style="vertical-align:top;" headers="d137628e43 ">
              <ul>
                <li>Guided discovery—helps shoppers find the right product
                  through natural conversation. It can narrow results based on
                  use case, budget, or preference. Example, "Show me
                  waterproof hiking boots under $150."</li>

                <li>Product comparisons—compares two or more products and
                  highlights key differences. It compares specifications,
                  features, price, ratings, and trade-offs so shoppers make
                  decisions with confidence. Example, "Compare these two
                  running shoes on cushioning, weight, and price."</li>

                <li>Multi-item kit builds—assembles complete sets, outfits, or
                  routines by finding each component together. For example, a
                  full poolside look or a starter kit.</li>

                <li>Cross-selling opportunities—surfaces relevant complementary
                  products alongside the main item to increase basket size and
                  round out the purchase.</li>

                <li>Answers to product questions—responds to specific feature
                  questions, for example, "Which of these two laptops is
                  better?" or "Do these shoes run true to size?"</li>

              </ul>
            </td>

            <td data-label="Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d137628e46 ">
              <ul>
                <li>Get B2C User Access Token—authenticates the shopper session
                  (guest or logged-in) before API calls.</li>

                <li>Search Commerce Products—searches the catalog, and supports
                  conversational context, facets, refinements, and custom
                  properties.</li>

                <li>Get B2C Product Details—full details for a single product
                  ID, including specifications, variants, pricing, and inventory.
                  The agent uses this information before rendering a product
                  tile or comparison.</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Response components: product\_carousel, product\_tile, product\_comparison, suggestions, tools.

To customize this agent:

Product Expert drives the discovery experience so it exposes the widest set of tuning points. You can adjust this subagent without changing the underlying reasoning node:

- Catalog context (`retailer_description`)—determines the search quality. Provide guidance on how to search the catalog. Include catalog structure, product and collection names, and category vocabulary. The more specific the information is, the more effective the search.
- Brand voice (`retailer_voice`)—full tone specification: register, vocabulary, sentence length, what to say and an explicit never-say list, and how to shift tone by context. For example, a positive tone upon product discovery, or a neutral tone when the question is out of scope.
- Tool-calling behavior (`tool_calling_guidance`)—rules for how and when to search. Run parallel searches for multi-item requests, expand weak keywords into synonym lists, and find natural cross-sell partners. It helps you recover from zero-result searches by refining the search. Each rule string can have a maximum of 255 characters.
- Response formatting (`response_guidance`)—behavioral and formatting rules applied to every response. Specify how the response looks. You can instruct the subagent to include a carousel when mentioning products, bold product names, and make sure that the agent ends the conversation with a follow-up question. Optionally, specify whether to enforce language rules. Each rule string can have a maximum of 255 characters.
- Search enrichment and source (`customProperties`)—show custom attributes like ratings or sale flags on result. Use of `configTemplate`, which identifies the search source. The configuration drives the results. Also, `id_col`, which holds the product ID.
- Integration path—the Product Expert subagent communicates with your B2C Commerce instance to look up products and manage the cart. The integration path controls how it connects. Set the `useSfraApi` switch to `true` to route through SFRA controllers. Set it to `false` to call SCAPI directly. Select the option that suites your business logic. Specify the connections settings per session from the Messaging Session record. The settings include named credentials, apiVersion, siteId, orgId, locale, and currency.

These same variable-driven levers apply to the Cart and Order Confirmation subagents, with the scoped variants `cart_tool_calling_guidance` and order\_tool\_calling\_guidance, per-subagent behavior.