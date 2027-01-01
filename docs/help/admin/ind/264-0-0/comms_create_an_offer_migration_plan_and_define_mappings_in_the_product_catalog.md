---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ba0dd95d6daa56513167300169fe459330a14b11696b8d205bfad57aa1904da4
title: Create an Offer Migration Plan and Define Mappings in the Product Catalog
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_create_an_offer_migration_plan_and_define_mappings_in_the_product_catalog.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_create_an_offer_migration_plan_and_define_mappings_in_the_product_catalog.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f14d0115cae6f99fab09774f29554f40363c779f5928cc38506b1edc5d3ae344
description: To help customers who want to change offers, you can create a migration plan that allows switching from one product offer to another. A migration plan can define specific products that are eligible or can be open for changing from any product to any other product.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Create an Offer Migration Plan and Define Mappings in the Product Catalog

To help customers who want to change offers, you can create a migration plan that allows switching from one product offer to another. A migration plan can define specific products that are eligible or can be open for changing from any product to any other product.

For example, customers often request to switch her existing limited data plan to a plan with unlimited data, text, and talk. As a product modeler, you want to ensure that customers are eligible for the switch. You create a new migration plan and make sure that the any-to-any plan path is available. This allows you to switch a limited plan to an unlimited plan.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

Migration plans can have change fees. See [Set Up Change Fees in the Product Catalog](https://help.salesforce.com/s/articleView?id=ind.comms_set_up_change_fees_in_the_product_catalog.htm&release=264.0.0&type=5 "Service providers often charge fees for making changes to existing plans to cover their costs. As a service provider, you can charge change fees.").

You can define exceptions to the any-to-any offer plan. This means that the customer can only migrate to the new plan if the source and target defined in the exceptions list match the criteria. When you select the **Specific Offers** migration path option, the mappings are used to define the allowed migration paths for the offers.

1. Click the App Launcher.
2. Search for Vlocity Product Designer or Vlocity Product Console in the quick find box and open it.
3. Create a new Offer Migration Plan.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d217650e79">
                  <p style="margin-bottom:0;">Interface</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d217650e85">
                  <p style="margin-bottom:0;">Action</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d217650e91">
                  <p style="margin-bottom:0;">Example</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Interface" class="slds-cell-wrap" style="vertical-align:top;" headers="d217650e79 ">
                  <p style="margin-bottom:0;">
                    Vlocity Product Designer
                  </p>
                </td>

                <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d217650e85 ">
                  <ul>
                    <li>
                      <p>Click the action button, and select <strong class="uicontrol">Offer Migration
                          Plans</strong>.</p>
                    </li>

                    <li>
                      <p>Click <strong class="uicontrol">New</strong>.</p>
                    </li>

                  </ul>
                </td>

                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d217650e91 ">
                  <div>
                    <a name="comms_create_an_offer_migration_plan_and_define_mappings_in_the_product_catalog__uuid-4fd5e915-c1e6-6e48-bac7-35ca206c1af8-en.png__d42e722032a1310"><!-- --></a><img style="width:350px;" id="comms_create_an_offer_migration_plan_and_define_mappings_in_the_product_catalog__uuid-4fd5e915-c1e6-6e48-bac7-35ca206c1af8-en.png__d42e722032a1310" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/new_migration_plan_upc.png" alt="New Offer Migration Plan">
                  </div>
                </td>

              </tr>
              <tr class="">
                <td data-label="Interface" class="slds-cell-wrap" style="vertical-align:top;" headers="d217650e79 ">
                  <p style="margin-bottom:0;">
                    Vlocity Product Console
                  </p>
                </td>

                <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d217650e85 ">
                  <p style="margin-bottom:0;">In the Product Management table, click the Plus sign next to
                    <strong class="uicontrol">Offer Migration Plan</strong>.
                  </p>
                </td>

                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d217650e91 ">
                  <div>
                    <a name="comms_create_an_offer_migration_plan_and_define_mappings_in_the_product_catalog__uuid-27ac1292-4657-3dd9-7f0c-8cd2b2815388-en.png__d42e722045a1310"><!-- --></a><img style="width:350px;" id="comms_create_an_offer_migration_plan_and_define_mappings_in_the_product_catalog__uuid-27ac1292-4657-3dd9-7f0c-8cd2b2815388-en.png__d42e722045a1310" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/new_offer_migration_plan.png" alt="New Offer Migration Plan">
                  </div>
                </td>

              </tr>
            </tbody>
          </table>
4. Enter the following required information. All fields marked with an asterisk are required.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Offer Migration Details: Required Information">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d217650e201">
                  <p style="margin-bottom:0;">Required Fields</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d217650e207">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d217650e201 ">
                  <p style="margin-bottom:0;">Name</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d217650e207 ">
                  <p style="margin-bottom:0;">Enter the name of the offer migration plan.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d217650e201 ">
                  <p style="margin-bottom:0;">Code</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d217650e207 ">
                  <p style="margin-bottom:0;">Enter a unique code for the offer migration plan.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d217650e201 ">
                  <p style="margin-bottom:0;">Account Scope</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d217650e207 ">
                  <p style="margin-bottom:0;">Select the account to which the offer migration plan applies.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Required Fields" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d217650e201 ">
                  <p style="margin-bottom:0;">Product Family</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d217650e207 ">
                  <p>Select the family of products to which the offer migration plan
                    applies. In Salesforce, a product family provides a way to categorize
                    products.</p>
                  <p>In
                    telecommunications, a product family can represent the following
                    products and services:</p>
                  <ul>
                    <li>
                      <p>Internet</p>
                    </li>

                    <li>
                      <p>TV</p>
                    </li>

                    <li>
                      <p>Wireless Mobile</p>
                    </li>

                    <li>
                      <p>Broadband</p>
                    </li>

                    <li>
                      <p>Support</p>
                    </li>

                    <li>
                      <p>Fixed Line</p>
                    </li>

                  </ul>
                  <p>As a service provider, you can use product families
                    to categorize products one way for internal operations, and another
                    way for external presentation. It's up to you to determine how to
                    categorize or classify the products. The root catalog may have several
                    categorizations for presenting products to customers on an eCommerce
                    website.</p>
                  <p style="margin-bottom:0;">The Offer Migration Plan's Product Family field
                    can be a subset or a complete set of the Product2 object's Product
                    Family field.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Required Fields" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d217650e201 ">
                  <p style="margin-bottom:0;">Migration Method</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d217650e207 ">
                  <p>Select the migration method. The offer migration plan applies to
                    either Any-to-Any offers or Specific offers.</p>
                  <ul>
                    <li>
                      <p>For Any-to-Any offers, users can upgrade or downgrade plans
                        without any restrictions. The product administrator can allow
                        upgrades or downgrades from any-to-any offers, with or without
                        exceptions.</p>
                      <p>If you're using versioned offers, Any-to-Any means that any
                        version of an offer can migrate to any version of the same offer
                        or of another offer.</p>
                      <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                        <div class="slds-media slds-media_responsive">
                          <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-tip"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_tip.png" alt="Tip"></span></div>
                          <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Tip</span>
                            <p>In most cases, use Any-to Any to migrate with versioned
                              offers to have the most flexibility.</p>
                          </div>
                        </div>
                      </div>

                    </li>

                    <li>
                      <p>For Specific offers, users can only migrate to plans that meet
                        the criteria defined in the Offer Migration Component Mappings
                        section. The product administrator can allow upgrades or
                        downgrades between named offers.</p>
                      <p>If you're using versioned offers, Specific means an offer can
                        migrate only to a later version of the same or different product.
                        For example, Offer A version 1 can migrate to Offer A version 3 or
                        to Offer B version 2.</p>
                    </li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>
5. Enter the following optional information:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Offer Migration Details: Optional Information">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d217650e395">
                  <p style="margin-bottom:0;">Optional Fields</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d217650e401">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Optional Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d217650e395 ">
                  <p style="margin-bottom:0;">Description</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d217650e401 ">
                  <p style="margin-bottom:0;">Provide a description of the offer migration plan.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Optional Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d217650e395 ">
                  <p style="margin-bottom:0;">Business Reason</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d217650e401 ">
                  <p style="margin-bottom:0;">Enter the business rationale for the offer migration
                    plan.</p>
                </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d217650e395 d217650e401 ">
                  <p style="margin-bottom:0;">Effectivity
                    Fields</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Optional Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d217650e395 ">
                  <p style="margin-bottom:0;">Active</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d217650e401 ">
                  <p style="margin-bottom:0;">Select this option to activate the offer migration
                    plan.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Optional Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d217650e395 ">
                  <p style="margin-bottom:0;">Effectivity Start Date</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d217650e401 ">
                  <p style="margin-bottom:0;">Enter the start date for the offer migration plan.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Optional Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d217650e395 ">
                  <p style="margin-bottom:0;">Effectivity End Date</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d217650e401 ">
                  <p style="margin-bottom:0;">Enter the end date for the offer migration plan.</p>
                </td>

              </tr>
            </tbody>
          </table>
6. Click **Save**.
7. Click the Offer Migration Component Mappings facet on the left navigation pane.
8. Click **New Offer Migration Component Mappings**.
9. Enter the required information in the General Properties configuration panel.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Offer Migration Component Mappings, General Properties">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d217650e546">
                  <p style="margin-bottom:0;">Required Fields</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d217650e552">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d217650e546 ">
                  <p style="margin-bottom:0;">Source Product</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d217650e552 ">
                  <p style="margin-bottom:0;">Search for and select the Source Product offer to migrate to the
                    new offer plan.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d217650e546 ">
                  <p style="margin-bottom:0;">Target Product</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d217650e552 ">
                  <p>Search for and select the new product offer to which to migrate
                    from the original plan.</p>
                  <p style="margin-bottom:0;">With versioning enabled, you can
                    replace the target offer with the same source offer. You might have a
                    different hierarchy for the same bundle with a different
                    referenceDate.</p>
                </td>

              </tr>
            </tbody>
          </table>
10. Select **Active**.
11. Click **Save**.