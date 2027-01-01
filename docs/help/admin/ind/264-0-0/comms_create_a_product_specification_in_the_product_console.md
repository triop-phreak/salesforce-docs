---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9ffc15a5ba12d806243a616b60d81397447a47f2e2b620fa151e2d5d37b74a6b
title: Create a Product Specification in the Product Console
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_create_a_product_specification_in_the_product_console.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_create_a_product_specification_in_the_product_console.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5e0ed116255b9d39d684bfa5b71ff5934caf4260cf51a41bc1ef61a2bcaf1034
description: You create product specifications from the object types. All fields, attributes, and layouts defined at the object type level are inherited by product specifications. For product specifications, you set values for the attributes and fields defined for the object type.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Create a Product Specification in the Product Console

You create product specifications from the object types. All fields, attributes, and layouts defined at the object type level are inherited by product specifications. For product specifications, you set values for the attributes and fields defined for the object type.

An object type has one-to-many relationship with a product specification. In other words, you can create many product specifications from the same object type.

For example, for the Smartphone object type, you can create iPhone 6S Plus Product Spec and Samsung Galaxy S8 Product Spec.

After you define product specifications, you can associate them with prices, promotions, and context rules to create offers or commercial products that customers can purchase.

1. In the **Vlocity Product Console**, in the **Product Management** section, click the plus icon next to **Product**.
2. In the **New Product** page, complete the required fields:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d157045e75">
                  <p style="margin-bottom:0;">Field Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d157045e81">
                  <p style="margin-bottom:0;">Required?</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d157045e87">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d157045e75 ">
                  <p style="margin-bottom:0;">Object Type</p>
                </td>

                <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d157045e81 ">
                  <p style="margin-bottom:0;">Yes</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d157045e87 ">
                  <p>Select the object type you have previously created.</p>
                  <p style="margin-bottom:0;">For example, Smartphone type.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d157045e75 ">
                  <p style="margin-bottom:0;">Product Name</p>
                </td>

                <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d157045e81 ">
                  <p style="margin-bottom:0;">Yes</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d157045e87 ">
                  <p>Enter a name for the product. Product names appears to customers in the product catalog.</p>
                  <p>Example of a name: iPhone 6S Plus.</p>
                  <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                    <div class="slds-media slds-media_responsive">
                      <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png" alt="Note"></span></div>
                      <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> The pipe symbol ( | ) and single quotes ( ` ) are not supported in the product name. </div>
                    </div>
                  </div>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d157045e75 ">
                  <p style="margin-bottom:0;">Product Code</p>
                </td>

                <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d157045e81 ">
                  <p style="margin-bottom:0;">Yes</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d157045e87 ">
                  <p>A unique code for the product.</p>
                  <p style="margin-bottom:0;">For example, VLO-MOB-0003.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d157045e75 ">
                  <p style="margin-bottom:0;">Product Description</p>
                </td>

                <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d157045e81 ">
                  <p style="margin-bottom:0;">Yes</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d157045e87 ">
                  <p style="margin-bottom:0;">Description is displayed to customers in the product catalog.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d157045e75 ">
                  <p style="margin-bottom:0;">Active</p>
                </td>

                <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d157045e81 ">
                  <p style="margin-bottom:0;">Yes</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d157045e87 ">
                  <p>Activates the product so it can be associated with an offer.</p>
                  <div id="comms_create_a_product_specification_in_the_product_console__uuid-22256d7b-703e-2f6e-ae49-485cf47e2b6c_uuid-31ef007f-079d-8827-7ee6-bac4f392ff76"><a name="comms_create_a_product_specification_in_the_product_console__uuid-22256d7b-703e-2f6e-ae49-485cf47e2b6c_uuid-31ef007f-079d-8827-7ee6-bac4f392ff76"><!-- --></a>
                    <div>
                      <p>Deactivating a product after it's Active and available to sales channels can have multiple impacts, such as product hierarchies, rules, and existing orders. For example, a deactivated product is removed from the Industries Cart, but the Cart price isn’t changed.</p>
                    </div>
                  </div>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d157045e75 ">
                  <p style="margin-bottom:0;">Specification Type</p>
                </td>

                <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d157045e81 ">
                  <p style="margin-bottom:0;">Yes</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d157045e87 ">
                  <p style="margin-bottom:0;">Select the desired specification type.</p>
                </td>

              </tr>
            </tbody>
          </table>
3. Click **Save**.
4. Use the menu links on the left to complete additional fields that you have defined in **Layout Management** for the object type.