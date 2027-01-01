---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4287342fc66a211bcdbf45fcbf9f3599ff8303bff064ac2f97198e6e3fa5449f
title: Extend the Eligibility Criteria for Customer Acquisition Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_t_extend_the_eligibility_criteria_for_energy_and_utilities_296113.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_t_extend_the_eligibility_criteria_for_energy_and_utilities_296113.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2bd594eea1f210f96c1db0617d3185770d3dfae5cf4a83836eb86adcf8284c6b
description: Eligibility criteria are generally used to identify if the customer is qualified or potentially interested to enroll for certain products or services. The Customer Acquisition Management application uses the meter type owned by the customer as a criterion for filtering the products and services the customer is eligible for.
products:
  - Energy and Utilities
release: "264"
---
# Extend the Eligibility Criteria for Customer Acquisition Management

Eligibility criteria are generally used to identify if the customer is qualified or potentially interested to enroll for certain products or services. The Customer Acquisition Management application uses the meter type owned by the customer as a criterion for filtering the products and services the customer is eligible for.

Before You Begin

- Make sure that products are already configured in the application. To learn more about adding new products, see [Add Product Specification to the Reference Product Model](https://help.salesforce.com/s/articleView?id=ind.energy_t_add_product_specification_to_the_reference_product_model_292855.htm&release=264.0.0&type=5 "Products are also called a product specifications in Salesforce. A specification can be a single product or a product bundle with multiple child products. All these products are derived from the object types, and therefore inherit all the fields, attributes, and layout structures from the parent object.").

As an Energy provider, you can extend eligibility criteria to include any parameters which meet your specific requirements. For example, if your customers have electronic vehicles (EVs), you can provide specific products that meet their EV charging needs.

The Customer Acquisition Management application includes a base framework for catering to EV customers. You can extend this framework as per your requirements for EV customers.

The reference UI includes a checkbox. When you select it, it displays three types of EV options that you can choose from.

![Electric Vehicle Eligibility Criteria](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/energy_utilities/images/add_eligibility_criteria_ev.png)

You can choose to extend this functionality by modifying the UI and backend VIPs. There can be multiple implementations of this scenario depending on your requirements.

This section provides a high-level procedure for one implementation, where context rules are used to add EV criteria to specific products.

The application currently has three meter types configured - Smart, Standard, and Prepaid. As part of adding new eligibility criteria for EVs, a new meter type ElectricVehicle is introduced. Whenever the user selects the EV checkbox, the products qualifying ElectricVehicle criteria are displayed.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/images/icon_note.png)

Note

This implementation assumes that the **I am interested in Electric Vehicle options** checkbox option is only visible for Electricity service type. Also, these instructions are based on re-using the existing Green Energy Tariff as the selected "EV Product". This product comes preconfigured in the reference product model.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/images/icon_warning.png)

Warning

The implementation procedure described in this section demonstrates the high-level steps required to extend the eligibility criteria. The steps mentioned here may not fully meet your needs as each energy provider may have different market demands and requirements.

## Configure the Context Rules for EV Eligibility Criteria

To extend the eligibility criteria for electric vehicles (EVs), add a new context rule for the meter type attribute.

1. In the App Launcher, select Vlocity Product Console.
2. Click **Add** next to the **Rule**. Create a new rule with the following General Properties:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col>
                  <col>
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d85617e166">
                      <p style="margin-bottom:0;">Field</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d85617e172">
                      <p style="margin-bottom:0;">Value</p>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d85617e166 ">
                      <p style="margin-bottom:0;">Name</p>
                    </td>

                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d85617e172 ">
                      <p style="margin-bottom:0;">MeterTypeElectricVehicle</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d85617e166 ">
                      <p style="margin-bottom:0;">Code</p>
                    </td>

                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d85617e172 ">
                      <p style="margin-bottom:0;">MeterTypeElectricVehicle</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d85617e166 ">
                      <p style="margin-bottom:0;">Expression Mode</p>
                    </td>

                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d85617e172 ">
                      <p style="margin-bottom:0;">Or</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d85617e166 ">
                      <p style="margin-bottom:0;">Active </p>
                    </td>

                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d85617e172 ">
                      <p style="margin-bottom:0;">Checked</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d85617e166 ">
                      <p style="margin-bottom:0;">Effective Start Date</p>
                    </td>

                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d85617e172 ">
                      <p style="margin-bottom:0;">Enter today's date</p>
                    </td>

                  </tr>
                </tbody>
              </table>
3. Under **Rule Conditions**, click **Add Conditions** and select **Simple**.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col>
                  <col>
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d85617e288">
                      <p style="margin-bottom:0;">Field</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d85617e294">
                      <p style="margin-bottom:0;">Value</p>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d85617e288 ">
                      <p style="margin-bottom:0;">Code</p>
                    </td>

                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d85617e294 ">
                      <p style="margin-bottom:0;">MeterEV</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d85617e288 ">
                      <p style="margin-bottom:0;">Context Dimension</p>
                    </td>

                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d85617e294 ">
                      <p style="margin-bottom:0;">MeterType</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d85617e288 ">
                      <p style="margin-bottom:0;">Operator</p>
                    </td>

                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d85617e294 ">
                      <p style="margin-bottom:0;">==</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d85617e288 ">
                      <p style="margin-bottom:0;">Value</p>
                    </td>

                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d85617e294 ">
                      <p style="margin-bottom:0;">ElectricVehicle</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d85617e288 ">
                      <p style="margin-bottom:0;">Fail Level</p>
                    </td>

                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d85617e294 ">
                      <p style="margin-bottom:0;">Hard Fail</p>
                    </td>

                  </tr>
                </tbody>
              </table>
4. Click **Save**.
5. Go back to the **Vlocity Product Console**.
6. Click **Add** next to **Rule Set**. Create a new Rule Set with the following General Properties
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col>
                  <col>
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d85617e426">
                      <p style="margin-bottom:0;">Field </p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d85617e432">
                      <p style="margin-bottom:0;">Value</p>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d85617e426 ">
                      <p style="margin-bottom:0;">Name</p>
                    </td>

                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d85617e432 ">
                      <p style="margin-bottom:0;">Electric Vehicles Only</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d85617e426 ">
                      <p style="margin-bottom:0;">Description</p>
                    </td>

                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d85617e432 ">
                      <p style="margin-bottom:0;">Electric Vehicle Only</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d85617e426 ">
                      <p style="margin-bottom:0;">Rule Type</p>
                    </td>

                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d85617e432 ">
                      <p style="margin-bottom:0;">Qualification</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d85617e426 ">
                      <p style="margin-bottom:0;">Rule Purpose </p>
                    </td>

                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d85617e432 ">
                      <p style="margin-bottom:0;">Eligibility</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d85617e426 ">
                      <p style="margin-bottom:0;">Expression Mode</p>
                    </td>

                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d85617e432 ">
                      <p style="margin-bottom:0;">Or</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d85617e426 ">
                      <p style="margin-bottom:0;">Active</p>
                    </td>

                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d85617e432 ">
                      <p style="margin-bottom:0;">Checked</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d85617e426 ">
                      <p style="margin-bottom:0;">Effective Start Date</p>
                    </td>

                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d85617e432 ">
                      <p style="margin-bottom:0;">Enter today's date</p>
                    </td>

                  </tr>
                </tbody>
              </table>
7. Click **Save**.
8. Select **Children Rules** and click **New Child Rule**.
    
    Add the EV Rule created in the previous step:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col>
                  <col>
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d85617e588">
                      <p style="margin-bottom:0;">Field</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d85617e594">
                      <p style="margin-bottom:0;">Value</p>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d85617e588 ">
                      <p style="margin-bottom:0;">Rule</p>
                    </td>

                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d85617e594 ">
                      <p style="margin-bottom:0;">MeterTypeElectricVehicle</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d85617e588 ">
                      <p style="margin-bottom:0;">Sequence</p>
                    </td>

                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d85617e594 ">
                      <p style="margin-bottom:0;">40</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d85617e588 ">
                      <p style="margin-bottom:0;">Action Taken</p>
                    </td>

                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d85617e594 ">
                      <p style="margin-bottom:0;">Qualify</p>
                    </td>

                  </tr>
                </tbody>
              </table>
9. Click **Save**.

The new context rule for EVs is ready.

## Apply Context Rules to the Product

Add the context rule for electric vehicles (EVs) to the Green Energy product specification.

1. In the App Launcher, select Vlocity Product Designer.
2. Select **Products** from the drop-down.
3. In the Search box, search Green Energy and select **Green Energy Tariff**.
4. Select **Context Rules** Tab.
5. In the Qualification Rule Sets pane, search ElectricVehicle and click **+** next to **MeterTypeElectricVehicle**.

## Modify Reference UI

Modify the reference UI to pass the EV option selected by the user to the backend Integration Procedure.

1. In the App Launcher, select **OmniScripts**.
2. On **Find In page**, search VEE and expand **VEEDigitalOrder**.
3. Click the latest version of the **VEEDigitalCachingVIP(Version <latest>)**.
4. Click **New Version**.
5. Clone element **getOfferDetails (Integration Procedure Action)**.
6. Modify the new cloned Integration Procedure Action element with the following field values:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col>
                  <col>
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d85617e840">
                      <p style="margin-bottom:0;">Field </p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d85617e846">
                      <p style="margin-bottom:0;">Value</p>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d85617e840 ">
                      <p style="margin-bottom:0;">Name</p>
                    </td>

                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d85617e846 ">
                      <p style="margin-bottom:0;">getElectricOfferDetails</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d85617e840 ">
                      <p style="margin-bottom:0;">Conditional View</p>
                    </td>

                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d85617e846 ">
                      <p>Add new condition:</p>
                      <ul>
                        <li>
                          <p>Condition Type: Show Element if True</p>
                        </li>

                        <li>
                          <p>View Condition: EVCheckbox==true</p>
                        </li>

                      </ul>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d85617e840 ">
                      <p style="margin-bottom:0;">Remote Properties</p>
                    </td>

                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d85617e846 ">
                      <p>Add new Key-Value pair under Extra Payload:</p>
                      <ul>
                        <li>
                          <p>Key - electricMeterType</p>
                        </li>

                        <li>
                          <p>Value - ElectricVehicle</p>
                        </li>

                      </ul>
                    </td>

                  </tr>
                </tbody>
              </table>
7. Select **getOfferDetails** Integration Procedure.
8. Under Conditional View, add a new condition with the following value
    
    - Condition Type: Show Element if True
    - View Condition: EVCheckbox!=true
9. Click **Activate Version**.

When the user selects the Electric Vehicle checkbox, the OmniScript passes the EV meter type value to the Integration Procedure.

## Modify the Digital Caching Integration Procedure

Modify the VEEDigitalCachingVIP Integration Procedure to cache the EV products.

1. In the App Launcher, select **Omnistudio Integration Procedures**.
2. In **Find In page**, search VEE and expand **VEE/DigitalCachingVIP**.
3. Click the latest version of the **VEEDigitalCachingVIP(Version <latest>)**.
4. In the Procedure Configuration, click **Create Version**.
5. In Caching VIP create a new Data Mapper element to create a combination for Electric vehicles.
    
    ```
    "Product": [   
    {     "CatalogCode": "CONSUMERELECTRICITY",     
           "MeterType": "ElectricVehicle"   
    }
    ```
6. Add a List remote action to combine this new combination with the list of existing combinations for CatalogCode and MeterType. The final list will look like this:
    
    ```
    "Product": [     
    {       
        "CatalogCode": "CONSUMERELECTRICITY",
        "MeterType": "Standard"     
    },     
    {       
        "CatalogCode": "CONSUMERGAS",
        "MeterType": "Standard"     
    },     
    {       
        "CatalogCode": "CONSUMERELECTRICITY",
        "MeterType": "Smart"     
    },     
    {       
        "CatalogCode": "CONSUMERGAS",
        "MeterType": "Smart"     
    },     
    {       
        "CatalogCode": "CONSUMERELECTRICITY",
        "MeterType": "ElectricVehicle"  
    }   
    ]
    ```
7. Perform getOffers remote action on the new list.

## Modify Digital Get Basket Integration Procedure

Modify the VEEDigitalGetBasket Integration Procedure to fetch the EV products.

1. In the App Launcher, select **Omnistudio Integration Procedures**.
2. In **Find In page**, search VEE and expand **VEE/DigitalGetBasket**.
3. Click the latest version of the **VEEDigitalGetBasket(Version <latest>)**.
4. In the Procedure Configuration, click **Create Version**.
5. Clone the GetOffers remote action element.
6. Update the new element with the following field values:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col>
                  <col>
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d85617e1174">
                      <p style="margin-bottom:0;">Field</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d85617e1180">
                      <p style="margin-bottom:0;">Value</p>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d85617e1174 ">
                      <p style="margin-bottom:0;">Name</p>
                    </td>

                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d85617e1180 ">
                      <p style="margin-bottom:0;">GetElectricOffer</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d85617e1174 ">
                      <p style="margin-bottom:0;">ADDITIONAL INPUT/OUTPUT/FAILURE RESPONSE</p>
                    </td>

                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d85617e1180 ">
                      <p style="margin-bottom:0;">Modify the value of the key <strong class="uicontrol">context</strong>
                        formula value to
                        <code>=TOSTRING(CONCAT('{"MeterType":"',%electricMetertype%,'"}'))</code>
                      </p>
                    </td>

                  </tr>
                </tbody>
              </table>
7. Merge the two lists obtained from GetOffers and GetElectricOffers using a List Action element similar to MergeOffersImageInbasket.
8. Perform the GetOfferDetails and GetBasketConfig actions on the list obtained in the above step.
9. Based on your requirements, you would have to extract the context for the Electric Vehicles from the merged list using formulas and DataMapper transformers. Since they are requirement-specific, the details of these are not included in this procedure. To understand more about the formulas and DataMappers added for the application, see the VEEDigitalCachingVIP Integration Procedure.
10. To finish, be sure to [Run Maintenance Jobs.](https://help.salesforce.com/s/articleView?id=ind.energy_t_run_maintenance_jobs_294902.htm&release=264.0.0&type=5 "When a new product is added or an existing product is modified, run the maintenance jobs to refresh the product hierarchy in the cache.")