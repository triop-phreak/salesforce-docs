---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0cffb6c8bedf132492c97ae06abf59b401a5e30a5f238fc12060cdc6b6f09816
title: Add Product Attributes to a Reference Product Model for Customer Acquisition Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_t_add_new_product_attributes_to_a_reference_product_model_for_energy_andutilities_295159.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_t_add_new_product_attributes_to_a_reference_product_model_for_energy_andutilities_295159.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 81e207ed9492a128e2cfe44461a32ee00fe2dfa98492600bceacbfe2d7efbc89
description: Each Energy & Utilities company has its own set of attributes associated with offered products. These attributes are used to determine different pricing values for the customers based on their inputs. The reference product model uses the Distribution Region attribute to determine the associated pricing. The customer specifies the location where they reside, and the application retrieves and displays the products with pricing applicable for that location
products:
  - Energy and Utilities
release: "264"
---
# Add Product Attributes to a Reference Product Model for Customer Acquisition Management

Each Energy & Utilities company has its own set of attributes associated with offered products. These attributes are used to determine different pricing values for the customers based on their inputs. The reference product model uses the Distribution Region attribute to determine the associated pricing. The customer specifies the location where they reside, and the application retrieves and displays the products with pricing applicable for that location

You can add additional attributes to the reference product model to create more complex scenarios for determining the price for the customers. For example, along with the Distribution Region, you can also add Payment Method as a new product attribute. This allows the customer to specify his location along with payment preference. Based on the customer input for Distribution Region and Payment Method, the application calculates the relevant pricing and displays it on the UI.

When you're done adding product attributes, remember to [Run Maintenance Jobs for Customer Acquisition Manager](https://help.salesforce.com/s/articleView?id=ind.energy_t_run_maintenance_jobs_294902.htm&release=264.0.0&type=5 "When a new product is added or an existing product is modified, run the maintenance jobs to refresh the product hierarchy in the cache.").

Here's the high-level workflow for adding a new product attribute Payment Method to the reference product model:

## Define New Product Attributes

In the Energy & Utilities market, attributes are instrumental in designing a product pricing matrix. Permutations and combinations of attributes such as meter type, annual consumption, distributed region, payment method, and customer category are used to come up with a pricing plan for each offered product.

To learn more about attributes, see [Picklists and Atrributes in EPC](https://help.salesforce.com/s/articleView?id=ind.comms_attributes_and_overrides_for_products_in_epc.htm&language=en_US).

Add a new product attribute definition for the Payment Method.

1. In the App Launcher, go to All Items and click **Vlocity Product Designer**.
2. Follow the instructions in [Define Attributes in Product Designer](https://help.salesforce.com/s/articleView?id=ind.comms_define_attributes_in_the_product_designer.htm&language=en_US) to create the Payment Method attribute.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Payment Method">
                <colgroup>
                  <col>
                  <col>
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d92688e128">
                      <p style="margin-bottom:0;">Field Name</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d92688e134">
                      <p style="margin-bottom:0;">Value</p>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e128 ">
                      <p style="margin-bottom:0;">Name</p>
                    </td>

                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e134 ">
                      <p style="margin-bottom:0;">Payment Method</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e128 ">
                      <p style="margin-bottom:0;">Code</p>
                    </td>

                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e134 ">
                      <p style="margin-bottom:0;">ATT_PAYMENT_METHOD</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e128 ">
                      <p style="margin-bottom:0;">Active</p>
                    </td>

                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e134 ">
                      <p style="margin-bottom:0;">Checked</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e128 ">
                      <p style="margin-bottom:0;">Attribute Category</p>
                    </td>

                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e134 ">
                      <p style="margin-bottom:0;">Commodity Cost Component</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e128 ">
                      <p style="margin-bottom:0;">Description</p>
                    </td>

                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e134 ">
                      <p style="margin-bottom:0;">Supported payment methods</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e128 ">
                      <p style="margin-bottom:0;">Value Type</p>
                    </td>

                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e134 ">
                      <p style="margin-bottom:0;">Text</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e128 ">
                      <p style="margin-bottom:0;">Default Value</p>
                    </td>

                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e134 ">
                      <p style="margin-bottom:0;">Leave blank</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e128 ">
                      <p style="margin-bottom:0;">Display Sequence</p>
                    </td>

                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e134 ">
                      <p style="margin-bottom:0;">40</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e128 ">
                      <p style="margin-bottom:0;">Filterable</p>
                    </td>

                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e134 ">
                      <p style="margin-bottom:0;">Checked</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e128 ">
                      <p style="margin-bottom:0;">Applicable Objects</p>
                    </td>

                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e134 ">
                      <p style="margin-bottom:0;">Product</p>
                    </td>

                  </tr>
                </tbody>
              </table>

## Add Payment Method Attribute to Object Type Layout

Object types are like Salesforce record types, but with enhanced capabilities. You can use object types to group products with similar characteristics and ensure consistent behavior and application of rules.

The newly defined Payment Method attribute must be added to the pre-existing object type layouts so that the new attribute can be displayed and configured for each offered product.

1. In the App Launcher, go to All Items and click **Vlocity Product Designer**.
2. Select **Vlocity Objects and Object Types** from the drop-down.
3. Select **Product2 Object**.
4. Expand the **Product2** and open **Commodity Commercial Object Type**.
5. Select **Layout Management** and click **Attribute** tab.
6. Add the **Payment Method** attribute in the **Commodity Attributes** section.
    
    ![Payment Method shown added to the Commodity Attributes section](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/energy_utilities/images/add_product_attribute_object_type_layout.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/images/icon_note.png)
    
    Note
    
    If you are not able to see Payment Method in the Attributes tab of the Object type, follow the steps in [Assign Attributes and Fields for an Object Type](https://help.salesforce.com/s/articleView?id=ind.comms_assign_attributes_and_fields_for_an_object_type.htm&language=en_US) to assign an attribute using the Product Console.
7. After the attribute is added, select the **Payment Method** attribute to edit it. In the **Edit Attribute** select the **Run-time Configurable** checkbox. Click **Done**.
8. Perform steps 6 and 7 for object types:
    
    - Standing Charges Object Type
    - Unit Rate Object Type

## Reassign Object Types to Product Specifications

To reflect the newly added product attribute in the product specification, reassign the object type to all the product specifications in your catalog.

1. In the App Launcher, go to All Items and click **Vlocity Product Designer**.
2. Select **Products** from the drop-down.
3. Select **Day/Night Tariff** product. In the **General Properties**, delete the value of field **Object Type** and reassign **Commodity Commercial Object Type**.
4. Repeat this step for all your offered products. You can find all the configured commodity products in the reference product model in [Configured Commodity Products](https://docs.google.com/spreadsheets/d/1kge4fu9ozgcej1-xmydomdl0g1fdplcm/edit#gid=1317302495).

## Update the Calculation Matrix

Add the Payment Method to the existing calculation matrix to calculate the product pricing based on this newly added attribute.

1. In the App Launcher, go to All Items and click **Vlocity Calculation Matrices**.
2. Select **VEEDCSalesPricingMatrix**.
3. From the address bar, copy the record id for the **VEEDCSalesPricingMatrix** calculation matrix. For example, if the address bar has a URL `https://baseurl/lightning/r/vlocity_cmt__CalculationMatrix__c/a0h4x000006xQbLAAU/view`, the record id is `a0h4x000006xQbLAAU`.
4. Click **View Profile**, and select **Switch to Salesforce Classic**.
5. In the address bar, copy the record id to create a URL in the following format - `https://<baseurl>/<record-id>`.
    
    The **VEESCSalesPricingMatrix** record is displayed.
6. Scroll down to the **Vlocity Calculation Matrix Versions** section, and click the latest version of VEEDCSalesPricingMatrixV<latest-version>.
7. Click **Create New Version**.
8. In the **Table** section, under **Input Data**:
    
    - Append ;Payment Method to the **Characteristic Name** column value for each row. The final value for each row looks like `Distribution Region;Payment Method`.
    - Payment Method has two **Characteristic Values**: `Pay As You Go` and `Monthly Direct Debit`. For each product, add these values as two separate rows for a given distribution region. For example, for product Green Energy Unit Rate with distribution region Armagh, add two separate rows with the following values:
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Add Payment Method Attribute">
                    <colgroup>
                      <col>
                      <col>
                      <col>
                      <col>
                      <col>
                      <col>
                      <col>
                      <col>
                    </colgroup>
                    <thead class="slds-text-title_caps ">
                      <tr class="">
                        <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d92688e704">
                          <p style="margin-bottom:0;">Source Product Name</p>
                        </th>
                        <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d92688e710">
                          <p style="margin-bottom:0;">Source Product Code</p>
                        </th>
                        <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d92688e716">
                          <p style="margin-bottom:0;">Characterstic Name</p>
                        </th>
                        <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d92688e722">
                          <p style="margin-bottom:0;">Characterstic Value</p>
                        </th>
                        <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d92688e728">
                          <p style="margin-bottom:0;">MRC</p>
                        </th>
                        <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d92688e735">
                          <p style="margin-bottom:0;">NRC</p>
                        </th>
                        <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d92688e741">
                          <p style="margin-bottom:0;">UP</p>
                        </th>
                        <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d92688e747">
                          <p style="margin-bottom:0;">CM</p>
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr class="">
                        <td data-label="Source Product Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e704 ">
                          <p style="margin-bottom:0;">Unit Rate</p>
                        </td>

                        <td data-label="Source Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e710 ">
                          <p style="margin-bottom:0;">BG_GREEN_FUTURE_UR_2021</p>
                        </td>

                        <td data-label="Characterstic Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e716 ">
                          <p style="margin-bottom:0;">Distribution Region;Payment Method</p>
                        </td>

                        <td data-label="Characterstic Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e722 ">
                          <p style="margin-bottom:0;">Armagh;Pay As You Go</p>
                        </td>

                        <td data-label="MRC" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e728 ">
                          <p style="margin-bottom:0;">0</p>
                        </td>

                        <td data-label="NRC" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e735 ">
                          <p style="margin-bottom:0;">0</p>
                        </td>

                        <td data-label="UP" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e741 ">
                          <p style="margin-bottom:0;">0.2</p>
                        </td>

                        <td data-label="CM" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e747 ">
                          <p style="margin-bottom:0;">kWh</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Source Product Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e704 ">
                          <p style="margin-bottom:0;">Unit Rate</p>
                        </td>

                        <td data-label="Source Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e710 ">
                          <p style="margin-bottom:0;">BG_GREEN_FUTURE_UR_2021</p>
                        </td>

                        <td data-label="Characterstic Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e716 ">
                          <p style="margin-bottom:0;">Distribution Region;Payment Method</p>
                        </td>

                        <td data-label="Characterstic Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e722 ">
                          <p style="margin-bottom:0;">Armagh;Monthly Direct Debit</p>
                        </td>

                        <td data-label="MRC" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e728 ">
                          <p style="margin-bottom:0;">0</p>
                        </td>

                        <td data-label="NRC" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e735 ">
                          <p style="margin-bottom:0;">0</p>
                        </td>

                        <td data-label="UP" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e741 ">
                          <p style="margin-bottom:0;">0.198</p>
                        </td>

                        <td data-label="CM" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e747 ">
                          <p style="margin-bottom:0;">kWh</p>
                        </td>

                      </tr>
                    </tbody>
                  </table>
    - Perform the above two steps for all the combinations of products, distribution region, and payment methods.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/images/icon_note.png)
        
        Note
        
        Alternatively, you can download the existing matrix as a CSV file using the **Download CSV**. Perform the changes using a text editor, and then upload them back using **Upload CSV**. Don’t forget to delete the existing data before uploading the updated CSV file. For more information, see [Setting Up Attribute Pricing Matrix](https://help.salesforce.com/s/articleView?id=ind.comms_set_up_attributepricingmatrix.htm&language=en_US).
9. Click **Save Data**.
10. Click **Edit** under **Vlocity Calculation Matrix Version Detail** section.
11. Update the **Priority** with the same value as the **Version**.
12. Select **Enabled**.
13. Click **Save**.
14. Click **Switch to Lightning Experience**.

## Update the GetDigitalBasket Integration Procedure

Update the Integration Procedures VEEDigitalGetBasket and VEEDigitalCachingVIP to enable the application to fetch the products based on the combination of distribution region and payment method.

1. In the App Launcher, select **Omnistudio Integration Procedures**.
2. In **Find In page**, search VEE and expand **VEE/DigitalGetBasket**.
3. Click the latest version of the **VEEDigitalGetBasket(Version <latest>)**.
4. In the Procedure Configuration, click **Create Version**.
5. Select **DRTransformSetDistRegionOnOffers**.
6. Under **ADDITIONAL INPUT/OUTPUT/FAILURE RESPONSE**, click **Add Key/Value Pair** and add an entry for payment method:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Payment Method Key/Value">
                <colgroup>
                  <col>
                  <col>
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d92688e1056">
                      <p style="margin-bottom:0;">Key</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d92688e1062">
                      <p style="margin-bottom:0;">Value</p>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e1056 ">
                      <p style="margin-bottom:0;">paymentMethod</p>
                    </td>

                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e1062 ">
                      <p style="margin-bottom:0;">%paymentMethod%</p>
                    </td>

                  </tr>
                </tbody>
              </table>
7. Click the **Link icon** next to **Data Mapper Interface** to open the **VEEDigitalSetDistributionRegionOnOffers** Data Mapper.
8. Select **Formulas**.
9. Click **Add Formulas** to add the following two formulas for payment method:
    
    - Formula 1
        
        - Formula
            
            ```
            IF(offerDetails:getOfferDetails:result:offerDetails:offer:childProducts:AttributeCategory:records:productAttributes:records:code == "ATT_PAYMENT_METHOD",paymentMethod,offerDetails:getOfferDetails:result:offerDetails:offer:childProducts:AttributeCategory:records:productAttributes:records:userValues)
            ```
        - Formula Result Path
            
            ```
            offerDetails:getOfferDetails:result:offerDetails:offer:childProducts:AttributeCategory:records:productAttributes:records:userValues
            ```
    - Formula 2
        
        - Formula
            
            ```
            IF(offerDetails:getOfferDetails:result:offerDetails:offer:childProducts:childProducts:AttributeCategory:records:productAttributes:records:code == "ATT_PAYMENT_METHOD",paymentMethod,offerDetails:getOfferDetails:result:offerDetails:offer:childProducts:childProducts:AttributeCategory:records:productAttributes:records:userValues)
            ```
        - Formula Result Path
            
            ```
            offerDetails:getOfferDetails:result:offerDetails:offer:childProducts:childProducts:AttributeCategory:records:productAttributes:records:userValues
            ```
10. Close the Data Mapper page and return to the VEEDigitalGetBasket page.
11. In the Procedure Configuration, click **Save**.
12. Click **Activate**.

GetDigitalBasket VIP is updated to fetch products for a combination of distribution region and payment method attributes.

## Update the Digital Caching Integration Procedure

Update the VEEDigitalCachingVIP Integration Procedure to enable the application to generate cache based on the combination of distribution region and payment method attributes.

1. Go to **Setup**
2. In the Quick Find, search custom and select **Custom Metadata Types**.
3. Click **New Custom Metadata Type** and create a new metadata type.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col>
                  <col>
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d92688e1282">
                      <p style="margin-bottom:0;">Field</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d92688e1288">
                      <p style="margin-bottom:0;">Description</p>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e1282 ">
                      <p style="margin-bottom:0;">Singular Label</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e1288 ">
                      <p style="margin-bottom:0;">VEEDigitalPricingAttributes</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e1282 ">
                      <p style="margin-bottom:0;">Plural Label</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e1288 ">
                      <p style="margin-bottom:0;">VEEDigitalPricingAttributes</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e1282 ">
                      <p style="margin-bottom:0;">Object Name</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e1288 ">
                      <p style="margin-bottom:0;">VEEDigitalPricingAttributes</p>
                    </td>

                  </tr>
                </tbody>
              </table>
4. Click **Save**.
5. In **Custom Fields**, click **New** and add paymentMethod and distRegion custom fields with the following values:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="distRegion Custom Fields">
                <colgroup>
                  <col>
                  <col>
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d92688e1383">
                      <p style="margin-bottom:0;">Field</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d92688e1389">
                      <p style="margin-bottom:0;">Value</p>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e1383 ">
                      <p style="margin-bottom:0;">Data Type</p>
                    </td>

                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e1389 ">
                      <p style="margin-bottom:0;">Text</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e1383 ">
                      <p style="margin-bottom:0;">Length</p>
                    </td>

                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e1389 ">
                      <p style="margin-bottom:0;">80</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e1383 ">
                      <p style="margin-bottom:0;">Field Label</p>
                    </td>

                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e1389 ">
                      <p style="margin-bottom:0;">distRegion</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e1383 ">
                      <p style="margin-bottom:0;">Field Name</p>
                    </td>

                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e1389 ">
                      <p style="margin-bottom:0;">distRegion</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e1383 ">
                      <p style="margin-bottom:0;">Field Manageability</p>
                    </td>

                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e1389 ">
                      <p style="margin-bottom:0;">Only the package developer (via package
                        upgrade)</p>
                    </td>

                  </tr>
                </tbody>
              </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="paymentMethod Custom Fields">
                <colgroup>
                  <col>
                  <col>
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d92688e1490">
                      <p style="margin-bottom:0;">Field</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d92688e1496">
                      <p style="margin-bottom:0;">Value</p>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e1490 ">
                      <p style="margin-bottom:0;">Data Type</p>
                    </td>

                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e1496 ">
                      <p style="margin-bottom:0;">Text</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e1490 ">
                      <p style="margin-bottom:0;">Length</p>
                    </td>

                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e1496 ">
                      <p style="margin-bottom:0;">80</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e1490 ">
                      <p style="margin-bottom:0;">Field Label</p>
                    </td>

                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e1496 ">
                      <p style="margin-bottom:0;">paymentMethod</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e1490 ">
                      <p style="margin-bottom:0;">Field Name</p>
                    </td>

                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e1496 ">
                      <p style="margin-bottom:0;">paymentMethod</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e1490 ">
                      <p style="margin-bottom:0;">Field Manageability</p>
                    </td>

                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e1496 ">
                      <p style="margin-bottom:0;">Only the package developer (via package
                        upgrade)</p>
                    </td>

                  </tr>
                </tbody>
              </table>
6. Go back to **Custom Metadata Types**.
7. Click **Manage Records** next to **VEEDigitalPricingAttributes**.
8. Click **New**. Add a new pricing record with the following values:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="New Custom Record">
                <colgroup>
                  <col>
                  <col>
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d92688e1631">
                      <p style="margin-bottom:0;">Field</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d92688e1637">
                      <p style="margin-bottom:0;">Value</p>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e1631 ">
                      <p style="margin-bottom:0;">Label</p>
                    </td>

                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e1637 ">
                      <p style="margin-bottom:0;">PricingAttribute1</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e1631 ">
                      <p style="margin-bottom:0;">VEEDigitalPricingAttributes Name</p>
                    </td>

                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e1637 ">
                      <p style="margin-bottom:0;">PricingAttribute1</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e1631 ">
                      <p style="margin-bottom:0;">distRegion</p>
                    </td>

                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e1637 ">
                      <p style="margin-bottom:0;">Armagh</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e1631 ">
                      <p style="margin-bottom:0;">paymentMethod</p>
                    </td>

                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e1637 ">
                      <p style="margin-bottom:0;">Pay As You Go</p>
                    </td>

                  </tr>
                </tbody>
              </table>
9. Click **Save**.
10. Similarly, create new records for all the combinations of distRegion and paymentMethod.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col>
                  <col>
                  <col>
                  <col>
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d92688e1740">
                      <p style="margin-bottom:0;">Label</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d92688e1746">
                      <p style="margin-bottom:0;">VEEDigitalPricingAttributes Name</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d92688e1752">
                      <p style="margin-bottom:0;">distRegion</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d92688e1758">
                      <p style="margin-bottom:0;">paymentMethod</p>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e1740 ">
                      <p style="margin-bottom:0;">PricingAttribute2</p>
                    </td>

                    <td data-label="VEEDigitalPricingAttributes Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e1746 ">
                      <p style="margin-bottom:0;">PricingAttribute2</p>
                    </td>

                    <td data-label="distRegion" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e1752 ">
                      <p style="margin-bottom:0;">Armagh</p>
                    </td>

                    <td data-label="paymentMethod" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e1758 ">
                      <p style="margin-bottom:0;">Monthly Direct Debit</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e1740 ">
                      <p style="margin-bottom:0;">PricingAttribute3</p>
                    </td>

                    <td data-label="VEEDigitalPricingAttributes Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e1746 ">
                      <p style="margin-bottom:0;">PricingAttribute3</p>
                    </td>

                    <td data-label="distRegion" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e1752 ">
                      <p style="margin-bottom:0;">Derby</p>
                    </td>

                    <td data-label="paymentMethod" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e1758 ">
                      <p style="margin-bottom:0;">Pay As You Go</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e1740 ">
                      <p style="margin-bottom:0;">PricingAttribute4</p>
                    </td>

                    <td data-label="VEEDigitalPricingAttributes Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e1746 ">
                      <p style="margin-bottom:0;">PricingAttribute4</p>
                    </td>

                    <td data-label="distRegion" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e1752 ">
                      <p style="margin-bottom:0;">Derby</p>
                    </td>

                    <td data-label="paymentMethod" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e1758 ">
                      <p style="margin-bottom:0;">Monthly Direct Debit</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e1740 ">
                      <p style="margin-bottom:0;">PricingAttribute5</p>
                    </td>

                    <td data-label="VEEDigitalPricingAttributes Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e1746 ">
                      <p style="margin-bottom:0;">PricingAttribute5</p>
                    </td>

                    <td data-label="distRegion" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e1752 ">
                      <p style="margin-bottom:0;">Chichester</p>
                    </td>

                    <td data-label="paymentMethod" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e1758 ">
                      <p style="margin-bottom:0;">Pay As You Go</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e1740 ">
                      <p style="margin-bottom:0;">PricingAttribute6</p>
                    </td>

                    <td data-label="VEEDigitalPricingAttributes Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e1746 ">
                      <p style="margin-bottom:0;">PricingAttribute6</p>
                    </td>

                    <td data-label="distRegion" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e1752 ">
                      <p style="margin-bottom:0;">Chichester</p>
                    </td>

                    <td data-label="paymentMethod" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e1758 ">
                      <p style="margin-bottom:0;">Monthly Direct Debit</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e1740 ">
                      <p style="margin-bottom:0;">PricingAttribute7</p>
                    </td>

                    <td data-label="VEEDigitalPricingAttributes Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e1746 ">
                      <p style="margin-bottom:0;">PricingAttribute7</p>
                    </td>

                    <td data-label="distRegion" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e1752 ">
                      <p style="margin-bottom:0;">Salisbury</p>
                    </td>

                    <td data-label="paymentMethod" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e1758 ">
                      <p style="margin-bottom:0;">Pay As You Go</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e1740 ">
                      <p style="margin-bottom:0;">PricingAttribute8</p>
                    </td>

                    <td data-label="VEEDigitalPricingAttributes Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e1746 ">
                      <p style="margin-bottom:0;">PricingAttribute8</p>
                    </td>

                    <td data-label="distRegion" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e1752 ">
                      <p style="margin-bottom:0;">Salisbury</p>
                    </td>

                    <td data-label="paymentMethod" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e1758 ">
                      <p style="margin-bottom:0;">Monthly Direct Debit</p>
                    </td>

                  </tr>
                </tbody>
              </table>
11. In the App Launcher, select **Omnistudio Integration Procedures**.
12. In **Find In page**, search VEE and expand **VEE/DigitalCachingVIP**.
13. Click the latest version of the **VEEDigitalCachingVIP(Version <latest>)**.
14. In the Procedure Configuration, click **Create Version**.
15. Select **DRDistributionRegion**.
16. Under **ADDITIONAL INPUT/OUTPUT/FAILURE RESPONSE**, delete the entry for **distRegion**.
17. Click **Add Key/Value Pair** and add key/value pairs for the new fields created in the metadata:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Key/Value">
                <colgroup>
                  <col>
                  <col>
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d92688e2050">
                      <p style="margin-bottom:0;">Key</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d92688e2056">
                      <p style="margin-bottom:0;">Value</p>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e2050 ">
                      <p style="margin-bottom:0;">paymentMethod</p>
                    </td>

                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e2056 ">
                      <p style="margin-bottom:0;">%paymentMethod__c%</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e2050 ">
                      <p style="margin-bottom:0;">distRegion</p>
                    </td>

                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e2056 ">
                      <p style="margin-bottom:0;">%distRegion__c%</p>
                    </td>

                  </tr>
                </tbody>
              </table>
18. Click the **Link icon** next to **Data Mapper Interface** to open the **VEETransformDistributionRegion** Data Mapper.
19. Select **Formulas**.
20. Click **Add Formulas** to add the following four formulas for payment method:
    
    - Formula 1
        
        - Formula
            
            ```
            IF(offerDetails:getOfferDetails:result:offerDetails:offer:childProducts:AttributeCategory:records:productAttributes:records:code == "ATT_PAYMENT_METHOD",paymentMethod,offerDetails:getOfferDetails:result:offerDetails:offer:childProducts:AttributeCategory:records:productAttributes:records:userValues)
            ```
        - Formula Result Path
            
            ```
            offerDetails:getOfferDetails:result:offerDetails:offer:childProducts:AttributeCategory:records:productAttributes:records:userValues
            ```
    - Formula 2
        
        - Formula
            
            ```
            IF(offerDetails:FollowOnGetOfferDetails:result:offerDetails:offer:childProducts:AttributeCategory:records:productAttributes:records:code == "ATT_PAYMENT_METHOD",paymentMethod,offerDetails:FollowOnGetOfferDetails:result:offerDetails:offer:childProducts:AttributeCategory:records:productAttributes:records:userValues)
            ```
        - Formula Result Path
            
            ```
            offerDetails:getOfferDetails:result:offerDetails:offer:childProducts:AttributeCategory:records:productAttributes:records:userValues
            ```
    - Formula 3
        
        - Formula
            
            ```
            IF(offerDetails:getOfferDetails:result:offerDetails:offer:childProducts:childProducts:AttributeCategory:records:productAttributes:records:code == "ATT_PAYMENT_METHOD",paymentMethod,offerDetails:getOfferDetails:result:offerDetails:offer:childProducts:childProducts:AttributeCategory:records:productAttributes:records:userValues)
            ```
        - Formula Result Path
            
            ```
            offerDetails:getOfferDetails:result:offerDetails:offer:childProducts:childProducts:AttributeCategory:records:productAttributes:records:userValues
            ```
    - Formula 4
        
        - Formula
            
            ```
            IF(offerDetails:FollowOnGetOfferDetails:result:offerDetails:offer:childProducts:childProducts:AttributeCategory:records:productAttributes:records:code == "ATT_PAYMENT_METHOD",paymentMethod,offerDetails:FollowOnGetOfferDetails:result:offerDetails:offer:childProducts:childProducts:AttributeCategory:records:productAttributes:records:userValues)
            ```
        - Formula Result Path
            
            ```
            offerDetails:getOfferDetails:result:offerDetails:offer:childProducts:childProducts:AttributeCategory:records:productAttributes:records:userValues
            ```
21. Close the Data Mapper page and return to the VEEDigitalCachingVIP page.
22. In the Procedure Configuration, click **Save**.
23. Click **Activate**.

The Caching VIP is now updated to generate cache based on various combinations of payment method and distribution region attributes.

## Update the VEEDigitalSalesVIPCaching Scheduled Job

Update the scheduled job to fetch products based on the payment method and distribution region.

1. In the App Launcher, select **Vlocity Scheduled Jobs**.
2. Select **VEEDigitalSalesVIPCaching**.
3. Click **Edit** icon next to **Data Source Spec** field.
4. Replace the query with the following:
    
    ```
    SELECT distRegion__c,paymentmethod__c FROM MetaDataApiName
    ```

## Update the Reference UI for Payment Method

Update the reference UI to add the payment method field.

1. In the App Launcher, select **OmniScripts**.
2. On **Find In page**, search VEE and expand **VEEDigitalOrder**.
3. Click the latest version of the **VEEDigitalCachingVIP(Version <latest>)**.
4. Click **New Version**.
5. Expand **stepGetContextDetails**.
6. Scroll down, and add the Payment Preference as a radio button with two options:
    
    - Monthly Direct Debit
    - Pay As You Go
    
    ![Payment Method with Monthly Direct Debit and Pay As You Go selected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/energy_utilities/images/new_attribute_payment_method_ui_changes.png)
7. Close **stepGetContextDetails**.
8. Select **getOfferDetails**.
9. In the **Properties**, expand **Remote Properties**.
10. Under the **Extra Payload**, click **Add New Key/Value Pair**. Add payment method which is passed as input to the integration procedure:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col>
                  <col>
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d92688e2510">
                      <p style="margin-bottom:0;">Key</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d92688e2516">
                      <p style="margin-bottom:0;">Value</p>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e2510 ">
                      <p style="margin-bottom:0;">paymentMethod</p>
                    </td>

                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e2516 ">
                      <p style="margin-bottom:0;">%paymentMethod%</p>
                    </td>

                  </tr>
                </tbody>
              </table>
11. Close **getOfferDetails**.
12. Expand **Enroll**.
13. Locate element **TALocality**. This element displays the distribution region selected by the user in the get details step.
14. Add another text element below **TALocality** with the following details:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col>
                  <col>
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d92688e2594">
                      <p style="margin-bottom:0;">Field</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d92688e2600">
                      <p style="margin-bottom:0;">Value</p>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e2594 ">
                      <p style="margin-bottom:0;">Name</p>
                    </td>

                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e2600 ">
                      <p style="margin-bottom:0;">VEEPaymentMethod</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e2594 ">
                      <p style="margin-bottom:0;">Text</p>
                    </td>

                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d92688e2600 ">
                      <p style="margin-bottom:0;">%paymentMethod%</p>
                    </td>

                  </tr>
                </tbody>
              </table>
15. Click **Activate Version**.

The UI is now configured to pass Payment Method as user input to the Integration Procedure, and display the user choice of payment method on the enroll page.