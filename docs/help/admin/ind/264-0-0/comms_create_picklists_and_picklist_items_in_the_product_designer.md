---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 81f0f625f7efc8dbcf213fa745ee8e32f66b4274b7793b49b90330edbc86575c
title: Create Picklists and Picklist Items in the Product Designer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_create_picklists_and_picklist_items_in_the_product_designer.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_create_picklists_and_picklist_items_in_the_product_designer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b85c0395b94dbaea69add86d39e8d8a416f218984dee166cbed3b3ec2e110da7
description: A picklist is an ordered list of values that customers can choose from when buying a product. If an attribute includes predefined values, a picklist represents all available values for that attribute. You can reuse picklists across attributes assigned at the object type level or the product level.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Create Picklists and Picklist Items in the Product Designer

A picklist is an ordered list of values that customers can choose from when buying a product. If an attribute includes predefined values, a picklist represents all available values for that attribute. You can reuse picklists across attributes assigned at the object type level or the product level.

This information is for the Vlocity Product Designer and later. For the Vlocity Product Console, see [Create a Picklist in the Product Console](https://help.salesforce.com/s/articleView?id=ind.comms_create_a_picklist_in_the_product_console.htm&type=5&language=en_US).

You must define picklists before creating attributes.

You can create picklists for these data types: text, number, Boolean (True/False), date or datetime.

![example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

example

Example: iPhone picklists

The SmartPhone object has color and storage attributes, but the iPhone 11 has specific options for each. Monique is a product modeler and creates two picklists with the following list items for the iPhone 11. She makes the first option the default for each.

- iPhone 11 Colors — black, white, red, purple, green, and yellow
- iPhone 11 Storage — 64 GB, 128 GB, and 256 GB

![example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

example

Example: Customer Category and Service Type picklists

Energy customers are of different types and need different services. Monique is a product modeler and creates two picklists with the following list items for Energy consumers. She makes the first option the default for each.

- Customer Category — Consumer, Government, Large Enterprise, and Small and Medium Business
- Service Type — Electricity and Gas

Many customers need both electricity and gas, but these are separate products and Order line items.

To create a picklist:

1. From the Vlocity Product Designer, click the ![The down angle icon for the app navigation menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc_nav_menu_icon_upc.png) button, and select **Vlocity Picklists**.
    
    ![The Vlocity Picklists item highlighted in the Product Designer menu.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc_pc_nav_menu_picklists.png)
2. Click **New**.
    
    ![The New button highlighted in the Vlocity Picklists screen](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc_new_picklist_upc.png)
3. In the New Vlocity Picklist page, enter the following information.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d68859e158">
                  <p style="margin-bottom:0;">Field</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d68859e164">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d68859e158 ">
                  <p style="margin-bottom:0;">Picklist Name</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68859e164 ">
                  <p style="margin-bottom:0;">Enter a name. The name is used at design-time, not runtime. Customers do not see this name.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d68859e158 ">
                  <p style="margin-bottom:0;">Code</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68859e164 ">
                  <p>Enter a unique code that is shown only during design-time. Salesforce recommends PKL_&lt;alphanumeric-value&gt; for the naming convention for attributes.</p>
                  <p>Example: PKL_BANDWIDTH.</p>
                  <p style="margin-bottom:0;">Example: PKL_METERTYPE</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d68859e158 ">
                  <p style="margin-bottom:0;">Version Label</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68859e164 ">
                  <p>Enter a value to indicate a new version, such as v1.0.</p>
                  <p style="margin-bottom:0;">Use this when the versioning feature is enabled.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d68859e158 ">
                  <p style="margin-bottom:0;">Data Type</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68859e164 ">
                  <p>Enter the type of data for picklist items.</p>
                  <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                    <div class="slds-media slds-media_responsive">
                      <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png" alt="Note"></span></div>
                      <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span>
                        <p>Picklist attribute values are stored as text, even if the picklist you select has another&nbsp;Data Type, such as&nbsp;Number. If you use a Picklist attribute in a Set Value or Set Default Value rule, verify that the rule expresses the attribute's data type as text for the Value to Set and in the rule's Expression box.</p>
                      </div>
                    </div>
                  </div>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d68859e158 ">
                  <p style="margin-bottom:0;">Description</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68859e164 ">
                  <p style="margin-bottom:0;">Enter a description of the picklist, such as its purpose or associated offering.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d68859e158 ">
                  <p style="margin-bottom:0;">Lifecycle Status</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68859e164 ">
                  <p>Track the lifecycle status of a picklist. By default, new picklists or new versions of picklists are set to Draft by default.</p>
                  <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                    <div class="slds-media slds-media_responsive">
                      <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-error"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_warning.png" alt="Warning"></span></div>
                      <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;" id="comms_create_picklists_and_picklist_items_in_the_product_designer__note_a51c3b7e71e22489cdedf94ed987a195"><a name="comms_create_picklists_and_picklist_items_in_the_product_designer__note_a51c3b7e71e22489cdedf94ed987a195"><!-- --></a><span class="slds-text-title_caps">Warning</span>
                        <p>Don’t use the Released value in Fall '20 because it can have undesirable effects.</p>
                      </div>
                    </div>
                  </div>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d68859e158 ">
                  <p style="margin-bottom:0;">Active</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68859e164 ">
                  <p style="margin-bottom:0;">Indicate that the picklist is currently in use.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d68859e158 ">
                  <p>Effective From</p>
                  <p style="margin-bottom:0;">Effective Until</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68859e164 ">
                  <p style="margin-bottom:0;">Enter a date or date range when the item is effective.</p>
                </td>

              </tr>
            </tbody>
          </table>
4. Click **Done**.
    
    The page for the new picklist appears with a section for Picklist Items.
    
    ![The New Picklist Item​ button highlighted in the Picklist Items section on the Picklist page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc_new_picklist_items_button_upc.png)
5. Under the Picklist Items heading, click **New Picklist Item**.
6. Enter the following information.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d68859e375">
                  <p style="margin-bottom:0;">Field</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d68859e381">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d68859e375 ">
                  <p style="margin-bottom:0;">Value</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68859e381 ">
                  <p>Enter the value of a picklist item. This value must be unique within a picklist.</p>
                  <p>For example, for a Color picklist, you cannot have one item labeled <kbd>Silver</kbd> with a value of <kbd>Silver</kbd> and another item labeled <kbd>Default</kbd> with a value of <kbd>Silver</kbd>. The Default item must either have a different, unique value or be removed.</p>
                  <p style="margin-bottom:0;">The data type of this field is set by the picklist data type. The text value is important if the picklist item’s data type is other than text. For example, if the data type is numeric, and the value is 1, the text value is one (or 1 as text).</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d68859e375 ">
                  <p style="margin-bottom:0;">Code</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68859e381 ">
                  <p style="margin-bottom:0;">Enter the unique code (unique within this picklist) for the picklist item.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d68859e375 ">
                  <p style="margin-bottom:0;">Label</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68859e381 ">
                  <p style="margin-bottom:0;">Enter the item name as it appears on the picklist.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d68859e375 ">
                  <p style="margin-bottom:0;">Active</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68859e381 ">
                  <p>Indicates that the picklist item is in use.</p>
                  <p style="margin-bottom:0;">Picklists show only items that are set to Active. In Industries Cart, for example, if a line item has an attribute with a picklist, only the active picklist items are shown. Inactive picklist items are not. Also, batch jobs that use attribute assignments might be affected, such as EPCProductAttribJSONBatchJob which updates the JSONAttribute field on Product2 based on its attribute assignments.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d68859e375 ">
                  <p>Effective From</p>
                  <p style="margin-bottom:0;">Effective Until</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68859e381 ">
                  <p style="margin-bottom:0;">Enter a date or date range when the item is effective.</p>
                </td>

              </tr>
            </tbody>
          </table>
7. Click **Done**.
8. Repeat steps 5-7 until you’ve added all your picklist items.
9. To modify an existing picklist item, click the **Edit** icon, change fields, and click **Done**.
10. To change the sequence in which the picklist items display at runtime, drag and drop the picklist items, and click **Save Changes**.

[Create Attribute Categories in the Product Designer](https://help.salesforce.com/s/articleView?id=ind.comms_create_attribute_categories_in_the_product_designer.htm&release=264.0.0&type=5 "Use attribute categories to group product attributes. They also appear as headings at runtime in Industries Cart’s Filter and Configuration windows.")