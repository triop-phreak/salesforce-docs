---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8411f627280c5501e50be887e6f98dbf2a56eed73b5d3ae7f1cb161ee4e0f855
title: Create Product Bundles in the Product Designer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_create_product_bundles_in_the_product_designer.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_create_product_bundles_in_the_product_designer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cc55b7a570387499f9f542c8419e6d95733b9cc9729ae16909827fab2ab3d23c
description: Creating a product bundle as an offer involves creating the structure of the bundle, including the main product and the product child items that comprise the bundle offer.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Create Product Bundles in the Product Designer

Creating a product bundle as an offer involves creating the structure of the bundle, including the main product and the product child items that comprise the bundle offer.

Before You Begin

- [Add prices to the offers](https://help.salesforce.com/s/articleView?id=ind.comms_define_pricing_for_offers_in_the_product_designer.htm&release=264.0.0&type=5 "You can define price and cost, create promotions and offers, and apply adjustments and overrides."). Only offers with prices are listed in the Structure tab.
- Review [Offer Bundles, Cardinalities, and Relationships for Product Designer](https://help.salesforce.com/s/articleView?id=ind.comms_offer_bundles__cardinalities__and_relationships_for_product_designer.htm&release=264.0.0&type=5 "A product bundle is a set of products sold together. In Energy & Utilities Cloud, a bundle typically consists of a Commodity Offer and Commodity Components such as a Standing Charge and a Unit Rate.").
- If you're using offers to sell product specifications, review [Configuration for Offer Specification Realization](https://help.salesforce.com/s/articleView?id=ind.comms_configuration_for_offer_specification_realization.htm&release=264.0.0&type=5 "Product specifications and offers can be simple (stand-alone) or part of a bundle. Offers can be associated with object types or product specifications.") for guidelines on structures for offers and product specifications.

Communications Example

![example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

example

Example: New Product Bundle

Monique creates a bundle that is available to new customers. She creates a structure for an Apple iPhone 11 offer with three child products: 4G LTE data plan, unlimited talk and text, and Netflix.

![Structure view of a product bundle with an Apple iPhone and its child products](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc_structure_prod_bundle_comm.png)

Energy Example

![example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

example

Example: New Product Bundle

Monique creates a bundle that is available to residential customers needing only electricity. It consists of a Fixed Energy parent product and two child products: Standing Charges and Unit Rate.

![Example: New Product Bundle](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/fixedenergy.png)

For commercial energy customers, much larger bundles are often needed. There may be dozens of cost components, each of which is a child product in the bundle. For example, different unit rates might apply during peak and off-peak hours, in different seasons, and at different volumes of energy usage.

1. From the Vlocity Product Designer app, click the ![The down angle icon for the app navigation menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc_nav_menu_icon_upc.png) button, and select **Products**.
    
    ![Vlocity Product Designer App](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc_select_products_upc.png)
2. In the products list, click the product that will be bundled.
    
    The product opens on a new page.
3. From the product page, click the Structure tab.
4. Drag and drop products from the Quick Add panel onto the layout to create relationships. Only products that have prices are shown in the Quick Add panel.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)
    
    Note
    
    If you have more than 200,000 PCIs records in your org, contact Salesforce to index the `Product2.GlobalGroupKey__c` field for your org.
    
    After you drop a product into a parent node, it becomes a child of that node. You can modify product relationships.
    
    - Update the relationship properties in the Edit Relationship form.
        
        After you drop a product, bundle, or service on the structure tree, the Edit Relationship form appears on the right side. Also, you can click the white space on a box to see the Edit Relationship form.
    - Change the order of the nodes by dragging and dropping them into the desired order.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_tip.png)
    
    Tip
    
    To open a child product in a new tab, click the **Open in a new tab** icon.
    
    ![Open in a new tab icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc_structure_open_child_node.png)
5. In the Edit Relationship form, configure the following settings.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d87481e213">
                  <p style="margin-bottom:0;">Setting</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d87481e219">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d87481e213 ">
                  <p style="margin-bottom:0;">Min Quantity</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d87481e219 ">
                  <p style="margin-bottom:0;">Sets the minimum quantity required for a valid order.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d87481e213 ">
                  <p style="margin-bottom:0;">Default Quantity</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d87481e219 ">
                  <p style="margin-bottom:0;">Sets the default number of child products that are included in the bundle when it is added to the Industries Cart.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d87481e213 ">
                  <p style="margin-bottom:0;">Max Quantity</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d87481e219 ">
                  <p style="margin-bottom:0;">Sets the maximum quantity required for a valid order.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d87481e213 ">
                  <p style="margin-bottom:0;">Group Cardinality</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d87481e219 ">
                  <p style="margin-bottom:0;">If the root product has children, sets a Min Quantity and Max Quantity.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d87481e213 ">
                  <p style="margin-bottom:0;">Virtual Item</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d87481e219 ">
                  <p style="margin-bottom:0;">When checked, makes the product item not assetizable. This is customarily used as a grouping mechanism and to set cardinality for the parent product nodes.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d87481e213 ">
                  <p style="margin-bottom:0;">Collapse Hierarchy</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d87481e219 ">
                  <p>When checked, enables a Search Item dialog in the cart’s line items pane to find items within a bundle and then add these other products to the bundle. This is intended for use with very large product bundles.</p>
                  <p>For example, at run time, when you type in the name of the mobile handset that you are looking for in the search item dialog box, if the <strong class="uicontrol">Collapse Hierarchy</strong> flag is set to True, the product bundle displays all the mobile handset items in a drop-down list as suggestions for you. This is useful as the Mobile handset product bundle may be large and can have several items.</p>
                  <p>Collapse Hierarchy applies only to intermediate offers or product specifications in a structure (intermediate parents). It doesn't apply to these products in a structure:</p>
                  <ul>
                    <li>
                      <p>Top-level product specification or offer (root product)</p>
                    </li>

                    <li>
                      <p>Simple product specification that's associated with an offer</p>
                    </li>

                  </ul>
                  <p>When you enable this flag, products in the bundle don't appear in the sequence order. </p>
                  <p style="margin-bottom:0;">If you have multiple versions of child products with the versioning feature, the mini-search displays the correct version of child products based on the reference date (such as Opportunity, Quote and Order date). See <a href="https://help.salesforce.com/s/articleView?id=ind.comms_versioning_reference_dates.htm&amp;release=264.0.0&amp;type=5" title="For versioned products, reference dates determine which product version to use and affect the product structures. The reference dates and their use vary by object and business process. The availability of products is not based solely on the Versioning Start and End dates.">Versioning Reference Dates</a>.</p>
                </td>

              </tr>
            </tbody>
          </table>
6. Click **Save**.

A new or modified product bundle is saved.

With Fall '20 and later, the Structure view shows icons so that you can more easily differentiate products and their relationships without having to open each to view the details.

- Specification types (product, offers, service, and resource)
- Specification Sub Type (simple or complex product bundles)
- Relationship types between products:
    
    - Parent-child relationship
    - Associated product specification
    - Parent-child relationship within an associated product specification

Communications Example

![Communications Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc_prod_bundle_comms_result.png)

Energy Example

![Energy Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc_prod_bundle_energy_result.png)

You can delete a relationship from the product structure one node at a time. The deletion of a node is only prevented if it violates referential integrity. You can rearrange child products by dragging and dropping them.

[Override the Cardinality of a Child Product Bundle in Product Designer](https://help.salesforce.com/s/articleView?id=ind.comms_t_override_the_cardinality_of_a_child_product_bundle_in_productdesigner_165242.htm&release=264.0.0&type=5 "You can override product cardinality in a bundle. Cardinality overrides must be between the minimum and maximum limits set by the original cardinality.")