---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ae40c2fcabbeb4a2bdbf0dad3091d630945daa121867515f1254b09d1525257a
title: Create a Picklist in the Product Console
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_create_a_picklist_in_the_product_console.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_create_a_picklist_in_the_product_console.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5528b8077d08c50b5c1df9d3e2fc661e82e33a76f17a1495bbe1e8a8b662ad6d
description: A picklist is an ordered list of values that customers can choose from when buying a product. If an attribute includes predefined values, a picklist represents all available values for that attribute. You can reuse picklists across attributes assigned at the object type level or the product level.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Create a Picklist in the Product Console

A picklist is an ordered list of values that customers can choose from when buying a product. If an attribute includes predefined values, a picklist represents all available values for that attribute. You can reuse picklists across attributes assigned at the object type level or the product level.

If using attributes with picklists, this is the first step in the [Create Products in the Product Console](https://help.salesforce.com/s/articleView?id=ind.comms_create_products_in_the_product_console.htm&release=264.0.0&type=5 "With EPC, you can create an offering to sell to customers, such as an iPhone 11. Before creating an offering, you must create other entities, such as object types, attributes, and product specifications. You can then create bundled offerings and set pricing.") process. Otherwise, you can skip to the [Create Attributes in the Product Console](https://help.salesforce.com/s/articleView?id=ind.comms_create_attributes_in_the_product_console.htm&release=264.0.0&type=5 "A product attribute is a characteristic that defines a particular product and affects a consumer's purchase decision. Attributes can include product characteristics.") step. All steps must be performed in the specified order.

1. In the **Vlocity Product Console**, in the **Foundation** panel, click the plus icon next to **Picklist**.
2. Enter the following values for a new picklist:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d60754e80">
                  <p style="margin-bottom:0;">Field Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d60754e86">
                  <p style="margin-bottom:0;">Required?</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d60754e92">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d60754e80 ">
                  <p style="margin-bottom:0;">Picklist Name</p>
                </td>

                <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d60754e86 ">
                  <p style="margin-bottom:0;">Yes</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d60754e92 ">
                  <p style="margin-bottom:0;">Names are used to identify picklists in search results.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d60754e80 ">
                  <p style="margin-bottom:0;">Code</p>
                </td>

                <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d60754e86 ">
                  <p style="margin-bottom:0;">Yes</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d60754e92 ">
                  <p>A unique code for the picklist.</p>
                  <p>Typical naming convention for picklist code is PKL_&lt;alphanumeric-value&gt;.</p>
                  <p>For example, PKL_100900.</p>
                  <p style="margin-bottom:0;">The unique code is not enforced, but recommended.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d60754e80 ">
                  <p style="margin-bottom:0;">Description</p>
                </td>

                <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d60754e86 ">
                  <p style="margin-bottom:0;">No</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d60754e92 ">
                  <p style="margin-bottom:0;">Purpose of the picklist.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d60754e80 ">
                  <p style="margin-bottom:0;">Data Type</p>
                </td>

                <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d60754e86 ">
                  <p style="margin-bottom:0;">Yes</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d60754e92 ">
                  <p>Data type for the picklist items. Available values include:</p>
                  <ul>
                    <li>
                      <p>Text</p>
                    </li>

                    <li>
                      <p>Number</p>
                    </li>

                    <li>
                      <p>Date/Time</p>
                    </li>

                    <li>
                      <p>Date</p>
                    </li>

                    <li>
                      <p>Boolean</p>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d60754e80 ">
                  <p style="margin-bottom:0;">Active</p>
                </td>

                <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d60754e86 ">
                  <p style="margin-bottom:0;">Yes</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d60754e92 ">
                  <p style="margin-bottom:0;">Activates the picklist.</p>
                </td>

              </tr>
            </tbody>
          </table>
3. Click **Save**.
4. Click the **Picklist Items** tab.
5. Click **New Item**.
6. Enter values for the following fields:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d60754e300">
                  <p style="margin-bottom:0;">Field Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d60754e306">
                  <p style="margin-bottom:0;">Required?</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d60754e312">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d60754e300 ">
                  <p style="margin-bottom:0;">Text Value</p>
                </td>

                <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d60754e306 ">
                  <p style="margin-bottom:0;">Yes</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d60754e312 ">
                  <p>Value for the picklist item. This value must be unique within a picklist.</p>
                  <p>For example, for a Color picklist, you cannot have one item labeled <kbd>Silver</kbd> with a value of <kbd>Silver</kbd> and another item labeled <kbd>Default</kbd> with a value of <kbd>Silver</kbd>. The Default item must either have a different, unique value or be removed.</p>
                  <p style="margin-bottom:0;">The data type of this field is set by the picklist data type. Text value is important if picklist item’s data type is other than text. For example, if the data type is numeric, and the value is 1, the text value is one (or 1 as text).</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d60754e300 ">
                  <p style="margin-bottom:0;">Label</p>
                </td>

                <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d60754e306 ">
                  <p style="margin-bottom:0;">Yes</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d60754e312 ">
                  <p style="margin-bottom:0;">Label for the item as it appears in the picklist.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d60754e300 ">
                  <p style="margin-bottom:0;">Code</p>
                </td>

                <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d60754e306 ">
                  <p style="margin-bottom:0;">Yes</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d60754e312 ">
                  <p style="margin-bottom:0;">Unique code for the picklist item (unique within this picklist - not enforced but recommended)</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d60754e300 ">
                  <p style="margin-bottom:0;">Sequence</p>
                </td>

                <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d60754e306 ">
                  <p style="margin-bottom:0;">Yes</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d60754e312 ">
                  <p style="margin-bottom:0;">Order in which the item appears in the picklist.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d60754e300 ">
                  <p style="margin-bottom:0;">Abbreviation</p>
                </td>

                <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d60754e306 ">
                  <p style="margin-bottom:0;">No</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d60754e312 ">
                  <p style="margin-bottom:0;">Abbreviated version of the label.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d60754e300 ">
                  <p style="margin-bottom:0;">Active</p>
                </td>

                <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d60754e306 ">
                  <p style="margin-bottom:0;">Yes</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d60754e312 ">
                  <p style="margin-bottom:0;">Activates the picklist item.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d60754e300 ">
                  <p style="margin-bottom:0;">Effectivity</p>
                </td>

                <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d60754e306 ">
                  <p style="margin-bottom:0;">Yes</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d60754e312 ">
                  <p style="margin-bottom:0;">Date on which the item goes into effect</p>
                </td>

              </tr>
            </tbody>
          </table>
7. Click **Save**.
8. Follow Steps 5-7 to create additional picklist values.

[Create Attributes in the Product Console](https://help.salesforce.com/s/articleView?id=ind.comms_create_attributes_in_the_product_console.htm&release=264.0.0&type=5 "A product attribute is a characteristic that defines a particular product and affects a consumer's purchase decision. Attributes can include product characteristics.")