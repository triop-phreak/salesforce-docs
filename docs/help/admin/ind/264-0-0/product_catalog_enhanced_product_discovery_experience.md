---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f3f7cabeb1cddc96b38163f017dc5c0af8519fe9ac061524e915ac4807abda99
title: Product Discovery with Constraint Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_enhanced_product_discovery_experience.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_enhanced_product_discovery_experience.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c4e0dd788babfcbd3ab38a914003fb4d76e67c57b4aed8a84e7127fe3111e1dd
description: The Product Discovery with constraint rules experience helps you build accurate transactions as you browse the product catalog. You see real-time transaction details in the transaction preview, along with constraint rule outcomes such as disabled products, product recommendations, and rule messages. When you add or remove a product, Product Discovery automatically saves the change to the transaction, you don't pause your browsing or wait for the save to complete. While the save is in progress, you can continue going to a category, searching for more products, or reviewing recommendations. This non-blocking experience keeps the catalog fully interactive always.
products:
  - Revenue Cloud
release: "264"
---
# Product Discovery with Constraint Rules

The Product Discovery with constraint rules experience helps you build accurate transactions as you browse the product catalog. You see real-time transaction details in the transaction preview, along with constraint rule outcomes such as disabled products, product recommendations, and rule messages. When you add or remove a product, Product Discovery automatically saves the change to the transaction, you don't pause your browsing or wait for the save to complete. While the save is in progress, you can continue going to a category, searching for more products, or reviewing recommendations. This non-blocking experience keeps the catalog fully interactive always.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

As you browse the catalog, Product Discovery keeps the Product List page and the transaction preview in sync with your transaction. Each time you add a product, Product Discovery evaluates the updated transaction using configuration rules and updates rule messages, disabled products, recommendations, and the preview.

## Key Capabilities

The Product Discovery with constraint rules experience combines several capabilities on the Product List page.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Key Capabilities of Product Discovery with Constraint Rules">
        <caption>Key Capabilities of Product Discovery with Constraint Rules</caption>
        <colgroup>
          <col style="width:28.011204481792717%">
          <col style="width:71.98879551820728%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21475e71">Capability</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21475e74">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Capability" class="slds-cell-wrap" style="vertical-align:top;" headers="d21475e71 ">Visibility rules during product selection.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21475e74 ">
              <p>You can define constraint rules in a CML constraint model in Product
                Configurator to disable products, display rule messages, and show product
                recommendations. As you browse and add products, Product Discovery evaluates these
                rules and updates the configuration rule outcomes in the Product Discovery
                experience. You see rule messages at the top of the page, disabled products appear
                as disabled in the Disqualification filter. This immediate feedback helps you
                understand constraints as you make selections and avoid issues later in the
                transaction.</p>
              <div>
                <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                  <div class="slds-media slds-media_responsive">
                    <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png" alt="Note"></span></div>
                    <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> Product Discovery uses configuration rules, which you
                      define as constraint rules in a constraint model written in CML.<div>
                        <ul>
                          <li>When more than one message rule applies, Product Discovery shows
                            multiple messages in the message bar.</li>

                          <li>When a product is both recommended and disabled, you can’t add it.
                            Disabled rules take precedence.</li>

                          <li>When a disabled rule and a disqualification rule apply to the same
                            product, Product Discovery shows messages from both rules, and you can't
                            add the product.</li>

                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
                <p>When a disabled rule or a disqualification rule applies, Product
                  Discovery hides the affected products from the product list. Apply the
                  Disqualified filter to view them.</p>
              </div>
            </td>

          </tr>
          <tr class="">
            <td data-label="Capability" class="slds-cell-wrap" style="vertical-align:top;" headers="d21475e71 ">Product recommendations based on transaction.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21475e74 ">Product Discovery shows rule-based recommendations defined by configuration
              rules, based on your current transaction. You can add recommended products directly
              from the Recommendations list. Product Discovery shows the rule-based
              recommendations defined by configuration rules, based on your current transaction.
              You can add recommended products directly from the Recommendations list. Product
              Discovery honors qualification rules when showing recommended products.</td>

          </tr>
          <tr class="">
            <td data-label="Capability" class="slds-cell-wrap" style="vertical-align:top;" headers="d21475e71 ">Auto-add and auto-delete during product selection.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21475e74 ">Product Discovery evaluates configured rules and automatically adds or removes
              products from a transaction when the specified conditions are met.</td>

          </tr>
          <tr class="">
            <td data-label="Capability" class="slds-cell-wrap" style="vertical-align:top;" headers="d21475e71 ">Autosave for committed changes.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21475e74 ">When you add a product, Product Discovery saves it directly to the transaction.
              You don’t need a separate save action, so you can continue adding products while the
              transaction preview stays in sync.</td>

          </tr>
          <tr class="">
            <td data-label="Capability" class="slds-cell-wrap" style="vertical-align:top;" headers="d21475e71 ">Transaction preview during browsing.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21475e74 ">The transaction preview shows your current transaction in real time and updates
              automatically as you add or remove products. You can review products, quantities,
              and pricing while you continue browsing the catalog. </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note

- In transactions with many line items, adding or removing multiple products at the same time can occasionally lead to unexpected behavior. To ensure consistent results, add or remove products sequentially.
- The transaction preview shows committed transaction data only.
- Configuration rules are evaluated based on the current transaction and not all catalog results.
- If you turn off the feature, users see the older preview experience. The earlier preview doesn’t provide the same real-time updates or configuration rule visibility.

- **[Set Up Enhanced Product Discovery Features](https://help.salesforce.com/s/articleView?id=ind.product_catalog_set_up_enhanced_product_discovery_features.htm&release=264.0.0&type=5)**  
    Turn on enhanced Product Discovery features so that Product Discovery can show transaction previews, configuration rule outcomes, and rule-based recommendations, and automatically save product changes while users browse the catalog.
- **[Preview Transactions While Browsing the Catalog](https://help.salesforce.com/s/articleView?id=ind.product_catalog_preview_transactions_while_browsing_the_catalog.htm&release=264.0.0&type=5)**  
    Use the transaction preview to review product selections, quantities, and pricing in real time without leaving Product Discovery. The preview shows up to the 50 most recently added items in the transaction. For bundled products, the preview displays only the main product.
- **[Product Visibility and Recommendations in Real Time](https://help.salesforce.com/s/articleView?id=ind.product_catalog_view_visibility_rule_outcomes_during_product_discovery.htm&release=264.0.0&type=5)**  
    As you browse the catalog, Product Discovery evaluates the current transaction against configuration rules. Based on the rules you configure, Product Discovery shows messages, disables products, and recommended products directly in the browsing experience.