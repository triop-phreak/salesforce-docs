---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 966b50b1061d7797f2adf3e7bb340487577e3630094e0545743ba3e5ce00dbec
title: Manage Linear Relationships
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_slm_b2b_manage_linear_relationships.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_slm_b2b_manage_linear_relationships.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c429565b7d316fbbf7512877d3f49dd81eef22f29a1b018d843621ada306c11d
description: When a product relies on another product, link them on the quote or order so the dependency stays accurate through ordering, activation, and amendments.
products:
  - Media
release: "264"
---
# Manage Linear Relationships

When a product relies on another product, link them on the quote or order so the dependency stays accurate through ordering, activation, and amendments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Media Cloud Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d7961e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7961e70 ">To link products on a quote or an order:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7961e70 ">
              <p>Media Cloud Runtime</p>
              <p>OR</p>
              <p style="margin-bottom:0;">CME Sales Features</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7961e70 ">To unlink products on a quote or an order:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7961e70 ">
              <p>Media Cloud Runtime</p>
              <p>OR</p>
              <p style="margin-bottom:0;">CME Sales Features</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7961e70 ">To create an order from a quote:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7961e70 ">
              <p>Create Orders from Quotes</p>
              <p>AND</p>
              <p>Media Cloud Runtime</p>
              <p>AND</p>
              <p style="margin-bottom:0;">CME Sales Features</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7961e70 ">To amend and renew linked assets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7961e70 ">
              <p>Media Cloud Runtime</p>
              <p>OR</p>
              <p style="margin-bottom:0;">CME Sales Features</p>
            </td>

          </tr>
        </tbody>
      </table>

In the quote line item, each source product shows one of these statuses.

- Linked: The product meets all its dependencies.
- Missing Links: The product is missing a required link, or has some but not all of the required links. This status blocks the quote or order until you link an eligible related product.
- Not linked: An optional related product is available to link. This status doesn't block you.

A product with no Relies On rule shows no status and needs no action.

When you add a product with a Relies On rule to a quote or an order, Salesforce automatically links it to an eligible related product if only one match exists. If multiple products are eligible, Salesforce prompts you to select one. If a required dependency isn't met, Salesforce displays a validation message. The relationship flows from quote to order to asset and persists through amendments, keeping dependencies accurate across the lifecycle.

- **[Considerations for Linear Relationships](https://help.salesforce.com/s/articleView?id=ind.comms_considerations_for_linear_relationships.htm&release=264.0.0&type=5)**  
    Review these considerations before you create and manage Relies On rules.
- **[Automatic Linking](https://help.salesforce.com/s/articleView?id=ind.comms_automatic_linking.htm&release=264.0.0&type=5)**  
    When you add a source product, Salesforce links it automatically to an eligible related product if only one match exists.
- **[Link a Product Manually](https://help.salesforce.com/s/articleView?id=ind.comms_link_a_product_manually.htm&release=264.0.0&type=5)**  
    Link a source product to its related product on a quote or an order so that the dependency is satisfied.
- **[Unlink a Product](https://help.salesforce.com/s/articleView?id=ind.comms_unlink_a_product.htm&release=264.0.0&type=5)**  
    Remove a link between a source product and a related product when the dependency no longer applies.
- **[Review Links in the Side Panel](https://help.salesforce.com/s/articleView?id=ind.comms_review_links_in_the_side_panel.htm&release=264.0.0&type=5)**  
    Select a source product to open the side panel, where you can review its Relies On rule and linked related product. The side panel shows the applicable rule and the linked related products, and you can unlink a product without opening the Manage Links window.
- **[Relies On with Grouped Line Items](https://help.salesforce.com/s/articleView?id=ind.comms_relies_on_with_grouped_line_items.htm&release=264.0.0&type=5)**  
    You can create Relies On links between grouped line items, not just standalone products.
- **[Review Relies On Warnings in the Configurator](https://help.salesforce.com/s/articleView?id=ind.comms_review_relies_on_warnings_in_the_configurator.htm&release=264.0.0&type=5)**  
    When you configure a source product that has a mandatory Relies On rule, the configurator warns you if the required related product isn't linked.
- **[Create Orders from a Quote with Relies On Relationships](https://help.salesforce.com/s/articleView?id=ind.comms_create_orders_from_a_quote_with_relies_on_relationships.htm&release=264.0.0&type=5)**  
    Convert a quote that has Relies On relationships into one or more orders while keeping each source product together with the related products it depends on.
- **[Create Assets from an Order with Linked Products](https://help.salesforce.com/s/articleView?id=ind.comms_create_assets_from_an_order_with_linked_products.htm&release=264.0.0&type=5)**  
    Activate an order so that its Relies On relationships become relationships between the new assets.
- **[Relies On Relationships Across the Asset Lifecycle](https://help.salesforce.com/s/articleView?id=ind.comms_relies_on_relationships_across_asset_lifecycle.htm&release=264.0.0&type=5)**  
    After an order activates, the Relies On relationships become relationships between the new assets and are respected through amend, renew, and cancel.
- **[Review Related Assets](https://help.salesforce.com/s/articleView?id=ind.comms_review_related_assets.htm&release=264.0.0&type=5)**  
    On the account, the asset table shows each asset together with its related assets, so you can see the dependency without opening each record. Select an asset to open the side panel, which shows the applicable Relies On rule and the related assets for that asset.
- **[Amend and Renew Related Assets](https://help.salesforce.com/s/articleView?id=ind.comms_amend_and_renew_linked_assets.htm&release=264.0.0&type=5)**  
    Change or extend an asset that's part of a Relies On relationship without breaking the link.
- **[Cancel an Asset in a Relies On Relationship](https://help.salesforce.com/s/articleView?id=ind.comms_cancel_an_asset_in_a_relies_on_relationship.htm&release=264.0.0&type=5)**  
    Cancel an asset that's part of a Relies On relationship when no other product mandatorily relies on it.