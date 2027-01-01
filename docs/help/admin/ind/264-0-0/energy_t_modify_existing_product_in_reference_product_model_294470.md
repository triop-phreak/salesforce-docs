---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b973a238fdaea6c7783db76ee1bcc2e424ba69af11fb5b49278a3c42872eed28
title: Modify Existing Product in Reference Product Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_t_modify_existing_product_in_reference_product_model_294470.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_t_modify_existing_product_in_reference_product_model_294470.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dbceaacf6e77ee849265af8586a3cf2f93d3276f888ae56c4859994b8e16c2cc
description: The reference product model is designed with products that are commonly found in the Energy & Utilities market. If any of the existing products in the reference product model closely matches the products that you want to offer to the customer, you can easily modify the existing products to suit your requirements.
products:
  - Energy and Utilities
release: "264"
---
# Modify Existing Product in Reference Product Model

The reference product model is designed with products that are commonly found in the Energy & Utilities market. If any of the existing products in the reference product model closely matches the products that you want to offer to the customer, you can easily modify the existing products to suit your requirements.

Here is the structure of the _Green Future_ commodity product example which closes matches the pre-configured _Green Energy Tariff_ product specification.

![Green Future Product Model](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/energy_utilities/images/reference_product_catalog_object_type_hierarchy____green_future_product.png)

The steps below describe the workflow to modify the Green Energy Tariff product specification to match with the Green Future changes.

When you have finished, remember to [Run Maintenance Jobs](https://help.salesforce.com/s/articleView?id=ind.energy_t_run_maintenance_jobs_294902.htm&release=264.0.0&type=5 "When a new product is added or an existing product is modified, run the maintenance jobs to refresh the product hierarchy in the cache.")

## Modify Product Specification

Update the specifications in the reference product model to match with the Green Future product:

- Green Energy Tariff
- Unit Rate Green
- Standing Rate Green

1. In the App Launcher, go to All Items and click **Vlocity Product Designer**.
2. In the **Quick Find** box, search Green Energy Tariff.
    
    Click Green Energy Tariff to open the product page.
3. In the **Details** tab, update the following fields:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Modify Green Energy Product">
                <colgroup>
                  <col>
                  <col>
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d98438e170">
                      <p style="margin-bottom:0;">Field</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d98438e176">
                      <p style="margin-bottom:0;">Value</p>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d98438e170 ">
                      <p style="margin-bottom:0;">Product Name</p>
                    </td>

                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d98438e176 ">
                      <p style="margin-bottom:0;">Green Future</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d98438e170 ">
                      <p style="margin-bottom:0;">Product Description</p>
                    </td>

                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d98438e176 ">
                      <p style="margin-bottom:0;">The greenest home-energy tariffs you can get with
                        us.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d98438e170 ">
                      <p style="margin-bottom:0;">Product Code</p>
                    </td>

                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d98438e176 ">
                      <p style="margin-bottom:0;">PD_GREEN_FUTURE_2021</p>
                    </td>

                  </tr>
                </tbody>
              </table>
4. Click **Done**.
5. Select the **Structure** tab, and update **Unit Rate** and **Standing Charge** products with the following values:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Modify Standing Charges Green">
                <colgroup>
                  <col>
                  <col>
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d98438e274">
                      <p style="margin-bottom:0;">Field</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d98438e280">
                      <p style="margin-bottom:0;">Value</p>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d98438e274 ">
                      <p style="margin-bottom:0;">Product Code</p>
                    </td>

                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d98438e280 ">
                      <p style="margin-bottom:0;">CC_GREEN_FUTURE_SC_2021</p>
                    </td>

                  </tr>
                </tbody>
              </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Modify Unit Rate Green">
                <colgroup>
                  <col>
                  <col>
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d98438e321">
                      <p style="margin-bottom:0;">Field</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d98438e327">
                      <p style="margin-bottom:0;">Value</p>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d98438e321 ">
                      <p style="margin-bottom:0;">Product Code</p>
                    </td>

                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d98438e327 ">
                      <p style="margin-bottom:0;">CC_GREEN_FUTURE_UR_2021</p>
                    </td>

                  </tr>
                </tbody>
              </table>
6. Add new product images.

## Update Product Catalog

Update the catalog to include the new product code for the Green Future product.

1. In the App Launcher, go to All Items and click **Catalogs**.
2. Click **Consumer Electricity Catalog**.
3. Click **View All Records** under **Catalog Product Relationships**.
4. Click the **Action** menu next to **Green Energy Tariff**, and select **Edit**.
5. Update the **Green Energy Tariff** Catalog Product Relationship with the following value:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Modify Product Catalog Relationship ">
                <colgroup>
                  <col>
                  <col>
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d98438e457">
                      <p style="margin-bottom:0;">Fields</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d98438e463">
                      <p style="margin-bottom:0;">Values</p>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d98438e457 ">
                      <p style="margin-bottom:0;">Catalog Product Relationship Name</p>
                    </td>

                    <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d98438e463 ">
                      <p style="margin-bottom:0;">Green Future</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d98438e457 ">
                      <p style="margin-bottom:0;">Catalog</p>
                    </td>

                    <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d98438e463 ">
                      <p style="margin-bottom:0;">Consumer Electricity Catalog</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d98438e457 ">
                      <p style="margin-bottom:0;">Product</p>
                    </td>

                    <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d98438e463 ">
                      <p style="margin-bottom:0;">Green Future</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d98438e457 ">
                      <p style="margin-bottom:0;">Effective Date</p>
                    </td>

                    <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d98438e463 ">
                      <p style="margin-bottom:0;">Enter today's date</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d98438e457 ">
                      <p style="margin-bottom:0;">End Date</p>
                    </td>

                    <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d98438e463 ">
                      <p style="margin-bottom:0;">Leave blank</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d98438e457 ">
                      <p style="margin-bottom:0;">Is Active</p>
                    </td>

                    <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d98438e463 ">
                      <p style="margin-bottom:0;">Checked</p>
                    </td>

                  </tr>
                </tbody>
              </table>
6. Click Save.

## Replace a Modified Product's Pricing in the Calculation Matrix

When you modify a product, update the VEEDCSalesPricingMatrix calculation matrix. Delete the rows for the old product codes, and add rows for the new product codes and prices. This example replaces the Green Energy Tariff pricing with Green Future pricing.

1. In the App Launcher, go to All Items and click **Vlocity Product Designer**.
2. Click **VEEDCSalesPricingMatrix**.
3. From the address bar, copy the record id for the **VEEDCSalesPricingMatrix** calculation matrix. For example, if the address bar has a URL `https://baseurl/lightning/r/vlocity_cmt__CalculationMatrix__c/a0h4x000006xQbLAAU/view`, the record id is `a0h4x000006xQbLAAU`.
4. Click **View Profile**, and select **Switch to Salesforce Classic**.
5. In the address bar, copy the record id to create a URL in the following format - `https://<baseurl>/<record-id>`.
    
    The **VEESCSalesPricingMatrix** record is displayed.
6. Scroll down to the **Vlocity Calculation Matrix Versions** section, and click the latest version of VEEDCSalesPricingMatrixV<latest-version>.
7. Click **Create New Version**.
8. In the **Table** section, under **Input Data**, delete all the rows for the following Green Energy Tariff child product codes:
    
    - CC\_STANDING\_CHARGES\_GREEN
    - CC\_UNIT\_RATE\_GREEN
9. In the **Table** section, under **Enter New Data for Inputs**, add the following information:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Add Green Future Pricing Data">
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
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d98438e746">
                      <p style="margin-bottom:0;">Source Product Name</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d98438e752">
                      <p style="margin-bottom:0;">Source Product Code</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d98438e758">
                      <p style="margin-bottom:0;">Characterstic Name</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d98438e764">
                      <p style="margin-bottom:0;">Characterstic Value</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d98438e770">
                      <p style="margin-bottom:0;">MRC</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d98438e777">
                      <p style="margin-bottom:0;">NRC</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d98438e783">
                      <p style="margin-bottom:0;">UP</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d98438e789">
                      <p style="margin-bottom:0;">CM</p>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Source Product Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d98438e746 ">
                      <p style="margin-bottom:0;">Unit Rate</p>
                    </td>

                    <td data-label="Source Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d98438e752 ">
                      <p style="margin-bottom:0;">CC_GREEN_FUTURE_UR_2021</p>
                    </td>

                    <td data-label="Characterstic Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d98438e758 ">
                      <p style="margin-bottom:0;">Distribution Region</p>
                    </td>

                    <td data-label="Characterstic Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d98438e764 ">
                      <p style="margin-bottom:0;">Armagh</p>
                    </td>

                    <td data-label="MRC" class="slds-cell-wrap" style="vertical-align:top;" headers="d98438e770 ">
                      <p style="margin-bottom:0;">0</p>
                    </td>

                    <td data-label="NRC" class="slds-cell-wrap" style="vertical-align:top;" headers="d98438e777 ">
                      <p style="margin-bottom:0;">0</p>
                    </td>

                    <td data-label="UP" class="slds-cell-wrap" style="vertical-align:top;" headers="d98438e783 ">
                      <p style="margin-bottom:0;">0.198</p>
                    </td>

                    <td data-label="CM" class="slds-cell-wrap" style="vertical-align:top;" headers="d98438e789 ">
                      <p style="margin-bottom:0;">kWh</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Source Product Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d98438e746 ">
                      <p style="margin-bottom:0;">Unit Rate</p>
                    </td>

                    <td data-label="Source Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d98438e752 ">
                      <p style="margin-bottom:0;">CC_GREEN_FUTURE_UR_2021</p>
                    </td>

                    <td data-label="Characterstic Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d98438e758 ">
                      <p style="margin-bottom:0;">Distribution Region</p>
                    </td>

                    <td data-label="Characterstic Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d98438e764 ">
                      <p style="margin-bottom:0;">Chichester</p>
                    </td>

                    <td data-label="MRC" class="slds-cell-wrap" style="vertical-align:top;" headers="d98438e770 ">
                      <p style="margin-bottom:0;">0</p>
                    </td>

                    <td data-label="NRC" class="slds-cell-wrap" style="vertical-align:top;" headers="d98438e777 ">
                      <p style="margin-bottom:0;">0</p>
                    </td>

                    <td data-label="UP" class="slds-cell-wrap" style="vertical-align:top;" headers="d98438e783 ">
                      <p style="margin-bottom:0;">0.2</p>
                    </td>

                    <td data-label="CM" class="slds-cell-wrap" style="vertical-align:top;" headers="d98438e789 ">
                      <p style="margin-bottom:0;">kWh</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Source Product Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d98438e746 ">
                      <p style="margin-bottom:0;">Unit Rate</p>
                    </td>

                    <td data-label="Source Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d98438e752 ">
                      <p style="margin-bottom:0;">CC_GREEN_FUTURE_UR_2021</p>
                    </td>

                    <td data-label="Characterstic Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d98438e758 ">
                      <p style="margin-bottom:0;">Distribution Region</p>
                    </td>

                    <td data-label="Characterstic Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d98438e764 ">
                      <p style="margin-bottom:0;">Derby</p>
                    </td>

                    <td data-label="MRC" class="slds-cell-wrap" style="vertical-align:top;" headers="d98438e770 ">
                      <p style="margin-bottom:0;">0</p>
                    </td>

                    <td data-label="NRC" class="slds-cell-wrap" style="vertical-align:top;" headers="d98438e777 ">
                      <p style="margin-bottom:0;">0</p>
                    </td>

                    <td data-label="UP" class="slds-cell-wrap" style="vertical-align:top;" headers="d98438e783 ">
                      <p style="margin-bottom:0;">0.202</p>
                    </td>

                    <td data-label="CM" class="slds-cell-wrap" style="vertical-align:top;" headers="d98438e789 ">
                      <p style="margin-bottom:0;">kWh</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Source Product Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d98438e746 ">
                      <p style="margin-bottom:0;">Unit Rate</p>
                    </td>

                    <td data-label="Source Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d98438e752 ">
                      <p style="margin-bottom:0;">CC_GREEN_FUTURE_UR_2021</p>
                    </td>

                    <td data-label="Characterstic Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d98438e758 ">
                      <p style="margin-bottom:0;">Distribution Region</p>
                    </td>

                    <td data-label="Characterstic Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d98438e764 ">
                      <p style="margin-bottom:0;">Salisbury</p>
                    </td>

                    <td data-label="MRC" class="slds-cell-wrap" style="vertical-align:top;" headers="d98438e770 ">
                      <p style="margin-bottom:0;">0</p>
                    </td>

                    <td data-label="NRC" class="slds-cell-wrap" style="vertical-align:top;" headers="d98438e777 ">
                      <p style="margin-bottom:0;">0</p>
                    </td>

                    <td data-label="UP" class="slds-cell-wrap" style="vertical-align:top;" headers="d98438e783 ">
                      <p style="margin-bottom:0;">0.198</p>
                    </td>

                    <td data-label="CM" class="slds-cell-wrap" style="vertical-align:top;" headers="d98438e789 ">
                      <p style="margin-bottom:0;">kWh</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Source Product Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d98438e746 ">
                      <p style="margin-bottom:0;">Standing Charges</p>
                    </td>

                    <td data-label="Source Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d98438e752 ">
                      <p style="margin-bottom:0;">CC_GREEN_FUTURE_SC_2021</p>
                    </td>

                    <td data-label="Characterstic Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d98438e758 ">
                      <p style="margin-bottom:0;">Distribution Region</p>
                    </td>

                    <td data-label="Characterstic Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d98438e764 ">
                      <p style="margin-bottom:0;">Armagh</p>
                    </td>

                    <td data-label="MRC" class="slds-cell-wrap" style="vertical-align:top;" headers="d98438e770 ">
                      <p style="margin-bottom:0;">0</p>
                    </td>

                    <td data-label="NRC" class="slds-cell-wrap" style="vertical-align:top;" headers="d98438e777 ">
                      <p style="margin-bottom:0;">0</p>
                    </td>

                    <td data-label="UP" class="slds-cell-wrap" style="vertical-align:top;" headers="d98438e783 ">
                      <p style="margin-bottom:0;">0.15</p>
                    </td>

                    <td data-label="CM" class="slds-cell-wrap" style="vertical-align:top;" headers="d98438e789 ">
                      <p style="margin-bottom:0;">Day</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Source Product Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d98438e746 ">
                      <p style="margin-bottom:0;">Standing Charges</p>
                    </td>

                    <td data-label="Source Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d98438e752 ">
                      <p style="margin-bottom:0;">CC_GREEN_FUTURE_SC_2021</p>
                    </td>

                    <td data-label="Characterstic Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d98438e758 ">
                      <p style="margin-bottom:0;">Distribution Region</p>
                    </td>

                    <td data-label="Characterstic Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d98438e764 ">
                      <p style="margin-bottom:0;">Chichester</p>
                    </td>

                    <td data-label="MRC" class="slds-cell-wrap" style="vertical-align:top;" headers="d98438e770 ">
                      <p style="margin-bottom:0;">0</p>
                    </td>

                    <td data-label="NRC" class="slds-cell-wrap" style="vertical-align:top;" headers="d98438e777 ">
                      <p style="margin-bottom:0;">0</p>
                    </td>

                    <td data-label="UP" class="slds-cell-wrap" style="vertical-align:top;" headers="d98438e783 ">
                      <p style="margin-bottom:0;">0.19</p>
                    </td>

                    <td data-label="CM" class="slds-cell-wrap" style="vertical-align:top;" headers="d98438e789 ">
                      <p style="margin-bottom:0;">Day</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Source Product Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d98438e746 ">
                      <p style="margin-bottom:0;">Standing Charges</p>
                    </td>

                    <td data-label="Source Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d98438e752 ">
                      <p style="margin-bottom:0;">CC_GREEN_FUTURE_SC_2021</p>
                    </td>

                    <td data-label="Characterstic Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d98438e758 ">
                      <p style="margin-bottom:0;">Distribution Region</p>
                    </td>

                    <td data-label="Characterstic Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d98438e764 ">
                      <p style="margin-bottom:0;">Derby</p>
                    </td>

                    <td data-label="MRC" class="slds-cell-wrap" style="vertical-align:top;" headers="d98438e770 ">
                      <p style="margin-bottom:0;">0</p>
                    </td>

                    <td data-label="NRC" class="slds-cell-wrap" style="vertical-align:top;" headers="d98438e777 ">
                      <p style="margin-bottom:0;">0</p>
                    </td>

                    <td data-label="UP" class="slds-cell-wrap" style="vertical-align:top;" headers="d98438e783 ">
                      <p style="margin-bottom:0;">0.2</p>
                    </td>

                    <td data-label="CM" class="slds-cell-wrap" style="vertical-align:top;" headers="d98438e789 ">
                      <p style="margin-bottom:0;">Day</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Source Product Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d98438e746 ">
                      <p style="margin-bottom:0;">Standing Charges</p>
                    </td>

                    <td data-label="Source Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d98438e752 ">
                      <p style="margin-bottom:0;">CC_GREEN_FUTURE_SC_2021</p>
                    </td>

                    <td data-label="Characterstic Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d98438e758 ">
                      <p style="margin-bottom:0;">Distribution Region</p>
                    </td>

                    <td data-label="Characterstic Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d98438e764 ">
                      <p style="margin-bottom:0;">Salisbury</p>
                    </td>

                    <td data-label="MRC" class="slds-cell-wrap" style="vertical-align:top;" headers="d98438e770 ">
                      <p style="margin-bottom:0;">0</p>
                    </td>

                    <td data-label="NRC" class="slds-cell-wrap" style="vertical-align:top;" headers="d98438e777 ">
                      <p style="margin-bottom:0;">0</p>
                    </td>

                    <td data-label="UP" class="slds-cell-wrap" style="vertical-align:top;" headers="d98438e783 ">
                      <p style="margin-bottom:0;">0.23</p>
                    </td>

                    <td data-label="CM" class="slds-cell-wrap" style="vertical-align:top;" headers="d98438e789 ">
                      <p style="margin-bottom:0;">Day</p>
                    </td>

                  </tr>
                </tbody>
              </table>
10. Click **Save Data**.
11. Click **Edit** under **Vlocity Calculation Matrix Version Detail** section.
12. Update the **Priority** with the same value as the **Version**.
13. Select **Enabled**.
14. Click **Save**.
15. Click **Switch to Lightning Experience**.
16. To finish, [Run Maintenance Jobs.](https://help.salesforce.com/s/articleView?id=ind.energy_t_run_maintenance_jobs_294902.htm&release=264.0.0&type=5 "When a new product is added or an existing product is modified, run the maintenance jobs to refresh the product hierarchy in the cache.")