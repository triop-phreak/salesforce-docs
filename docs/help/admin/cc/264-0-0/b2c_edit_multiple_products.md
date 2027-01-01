---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1b1d2643a75ba0caa9cf578d5c4c06f37cdd59569c0b43821c6605171bd7d0a0
title: Edit Multiple Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_edit_multiple_products.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_edit_multiple_products.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f97de6ac0face633fa977e7e3da44c7c7b525385a57298febdcc5b12df38c669
description: Use B2C Commerce Business Manager to edit multiple products. Update or delete product attributes or reassign products to a category, copy or delete products, and modify prices.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Edit Multiple Products

Use B2C Commerce Business Manager to edit multiple products. Update or delete product attributes or reassign products to a category, copy or delete products, and modify prices.

1. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **site** | **Products and Catalogs** | **Products**.
2. To edit products in groups (or via batch processing), either:
    
    - Select the products you want to edit, and then click **Edit Selected**.
    - Click the **Select All** link and then click **Edit Selected**.
    - Click **Edit All** to edit the entire result set.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)
        
        Note Clicking **Select All** and **Edit All** marks the entire result set for editing.
3. On the Step 1: Select Action page, select one of these actions:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:27.47252747252747%">
              <col style="width:72.52747252747253%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d201486e115">Option</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d201486e118">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d201486e115 ">Update/Delete Product Attributes</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d201486e118 ">
                  <p>On the Step 2: Update/Delete Product Attributes page, click Select
                    Attributes, and select product attributes to be updated or
                    deleted.</p>
                  <p>If you don't enter an attribute value or select
                    <strong class="uicontrol">None,</strong> the corresponding product attribute
                    value is deleted.
                  </p>
                  <p>Edit or delete site-specific product attributes (for example,
                    <code>searchPlacement</code>, <code>searchRank</code>,
                    or <code>searchable</code>) by site. The change applies only to
                    the affected site.
                  </p>
                  <p>Updating product attribute for multiple products (bulk updates) in
                    Business Manager has a content/value/text limitation of 4000
                    characters.</p>
                  <p>Click <strong class="uicontrol">Finish</strong> to apply the changes you have
                    made to these attribute values to all the selected products. A
                    batch process performs the action.</p>
                  <p style="margin-bottom:0;"> To edit other products, click <strong class="uicontrol">Proceed and Return to
                      Products</strong>.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d201486e115 ">Assign Products to Catalog Category</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d201486e118 ">
                  <p>On the Step 2: Assign Products to Catalog Category page, select a
                    target catalog and one or more categories in that catalog. Use this
                    step to assign all products contained in the current search result
                    to the selected catalog category. </p>
                  <p>On the Step 3: Assign Products to Catalog Category Confirmation
                    page, specify the <code>Classification</code> and
                    <code>Primary</code> category. The classification category
                    defines the attribute set of the product. The primary category is
                    used as the standard presentation context within that catalog in
                    the storefront.
                  </p>
                  <p>Click <strong class="uicontrol">Finish</strong>. A batch process performs the
                    reassignment.</p>
                  <p style="margin-bottom:0;">Click <strong class="uicontrol">Finish: Return to Products</strong>to edit
                    other products.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d201486e115 ">Unassign Products from Catalog Categories</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d201486e118 ">
                  <p>This selection supports these actions on the selected products:</p>
                  <ol>
                    <li>Unassign from All Categories: Removes existing category
                      assignments. The user must have global catalog permission for
                      this mode.<p>On Step 3: Click <strong class="uicontrol">Finish: Go to Batch
                          Process</strong>. A batch process performs the
                        reassignment. </p>
                      <p>Click <strong class="uicontrol">Finish: Return to Products</strong> to
                        edit other products.</p>
                    </li>

                    <li>Unassign from All Site Catalog Categories: Removes existing
                      category assignments to the current site catalog. Assignments to
                      other catalogs aren’t affected. <p>On Step 3: Click
                        <strong class="uicontrol">Finish: Go to Batch Process</strong>. A
                        batch process performs the reassignment.
                      </p>
                      <p>Click <strong class="uicontrol">Finish: Return to Products</strong> to
                        edit other products.</p>
                    </li>

                    <li>Unassign from Select Site Catalog Categories: Removes existing
                      category assignments to selected categories in a selected site
                      catalog. After you select this option and click <strong class="uicontrol">Next
                        &gt;&gt;</strong>, select a catalog and one or more
                      categories within that catalog. This action applies only to
                      those selected categories; assignments to other categories
                      aren’t affected.</li>

                  </ol>
                  <p>A batch process performs the reassignments.</p>
                  <p>On Step 3: Click <strong class="uicontrol">Finish: Go to Batch
                      Process</strong>. A batch process performs the reassignment. </p>
                  <p style="margin-bottom:0;">Click <strong class="uicontrol">Finish: Return to Products</strong> to edit
                    other products.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d201486e115 ">Copy Products</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d201486e118 ">
                  <p>Select one or more products to copy. A batch process performs the
                    action. The copies are automatically given an ID of <code>product
                                 ID-x</code>, with X starting at one. When you return to the
                    product search, you see the new copies listed below the original
                    products. </p>
                  <p>On Step 2: Click <strong class="uicontrol">Finish: Go to Batch
                      Process</strong>. A batch process performs the reassignment. </p>
                  <p style="margin-bottom:0;">Click <strong class="uicontrol">Finish: Return to Products</strong> to edit
                    other products.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d201486e115 ">Delete Product</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d201486e118 ">Select one or more products to delete. A batch process performs
                  the action.</td>

              </tr>
              <tr class="">
                <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d201486e115 ">Modify Prices</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d201486e118 ">
                  <p>Select one or more products for a price change.</p>
                  <ol>
                    <li>Select a price book to edit.</li>

                    <li>Select price table in the price book.</li>

                    <li>Enter an amount.</li>

                    <li>Click <strong class="uicontrol">Next &gt;&gt;</strong>. <p>On Step 3: Click
                        <strong class="uicontrol">Finish: Go to Batch Process</strong>. A
                        batch process performs the reassignment.
                      </p>
                      <p>Click <strong class="uicontrol">Finish: Return to Products</strong> to
                        edit other products.</p>
                    </li>

                  </ol>
                </td>

              </tr>
              <tr class="">
                <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d201486e115 ">Lock Products</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d201486e118 ">
                  <p>Select one or more products to lock. </p>
                  <p>On Step 2: Click
                    <strong class="uicontrol">Finish: Go to Batch Process</strong>. A batch
                    process performs the reassignment.
                  </p>
                  <p style="margin-bottom:0;">Click <strong class="uicontrol">Finish: Return to Products</strong> to edit
                    other products.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d201486e115 ">Unlock Products</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d201486e118 ">
                  <p>Select one or more products to unlock. </p>
                  <p>On Step 2: Click
                    <strong class="uicontrol">Finish: Go to Batch Process</strong>. A batch
                    process performs the reassignment.
                  </p>
                  <p style="margin-bottom:0;">Click <strong class="uicontrol">Finish: Return to Products</strong> to edit
                    other products.</p>
                </td>

              </tr>
            </tbody>
          </table>