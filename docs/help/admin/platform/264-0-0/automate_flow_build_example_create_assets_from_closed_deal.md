---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b990c2e37c5861684d259c0dca4fceffb693fe389495eaa0d4c291b665c56fb2
title: Create Asset Records for All Products in a Collection Flow Example
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_build_example_create_assets_from_closed_deal.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_example_create_assets_from_closed_deal.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 272c75fe20add7e4ccf1fe8eb71db53be0f8e6d4b751a722f8288466df4cfc10
description: Turn the products on an opportunity that's Closed Won into assets, by using a record-triggered flow with a transform element. No loop required.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Create Asset Records for All Products in a Collection Flow Example

Turn the products on an opportunity that's Closed Won into assets, by using a record-triggered flow with a transform element. No loop required.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d171655e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d171655e57 ">To open, edit, create, activate, or
              deactivate a flow using all flow types, elements, and features available in Flow
              Builder, including AI:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d171655e57 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note You don't need to be an admin to have the Manage Flow permission. Ask your admin to add it to your profile or permission set.

This example uses the standard Opportunity Product and Asset objects. To test it, use an opportunity that has at least one product and an account. To see the assets that the flow creates, users need read access to assets. The flow creates the assets even if the user who closes the opportunity can't create assets.

Every asset needs an account or a contact. If an opportunity has no account, the flow fails and the opportunity can't be saved as Closed Won.

Here's the scenario. Your customers buy products, but nobody records what they own. When a customer calls for support or renewal, your team digs through old opportunities to find out what they bought.

This flow builds that record for you. When an opportunity reaches Closed Won, the flow gets the opportunity's products. It then maps each product to an asset, which links the product to the customer's account. Finally, it creates all the assets all at the same time.

1. Open the Flows list view.
    
    - From the Automation app, select the **Flows** tab.
    - From the **Flows** tab in any Lightning app, click the actions menu and select **Open Flow**.
    - From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
    
    Note that the Automation app and Flows tab options don't require Setup access.
2. Create a record-triggered flow.
    
    - From the Automation app, click **New** | **Triggered Automations** | **Record-Triggered Flow**.
    - From Setup, click **New Flow** | **Triggered Automations** | **Record-Triggered Flow**
    
    The new record-triggered flow opens in Flow Builder.
3. Configure the Start element so the flow runs when an opportunity becomes Closed Won.
    
    The Start element sets the object and the conditions that trigger the flow. The flow runs when an opportunity's stage changes to Closed Won.
    
    1. For Object, select **Opportunity**.
    2. For Trigger the Flow When, select **A record is updated**.
    3. In the Set Entry Conditions section, for Condition Requirements, select **All Conditions Are Met (AND)**.
    4. For Field, select **Stage**. For Operator, select **Equals**, and for Value, select **Closed Won**.
    5. For When to Run the Flow for Updated Records, select **Only when a record is updated to meet the condition requirements**.
        
        This option runs the flow when the deal closes, so it doesn't create duplicate assets if someone edits the opportunity later. If someone reopens the opportunity and closes it again, the flow runs again and creates another set of assets.
    6. For Optimize the Flow for, select **Actions and Related Records**.
4. Add a Get Records element that gets the opportunity's products.
    
    This step builds a collection of the products that someone added to the closed opportunity.
    
    1. Click ![Add element plus icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_add_element_plus.png), and then select **Get Records**.
    2. For Label, enter Get Opportunity Products and let the API name autofill.
    3. For Description, enter Finds the products on the closed opportunity.
    4. For Object, select **Opportunity Product**.
    5. In the Filter Opportunity Product Records section, for Condition Requirements, select **All Conditions Are Met (AND)**.
    6. For Field, select **Opportunity ID**. For Operator, select **Equals**, and for Value, select **Triggering Opportunity** | **Opportunity ID**.
    7. For How Many Records to Store, select **All records**.
    8. For How to Store Record Data, select **Automatically store all fields**.
5. Add a Transform element that maps the opportunity products to assets.
    
    This step converts the collection of opportunity products into a collection of asset records, without a loop.
    
    ![Transform element with lines connecting the source fields to the Name, Price, Product2Id, PurchaseDate, and Quantity asset fields](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/create_assets_from_closed_deal/create_assets_transform_mapping.png)
    
    1. Click ![Add element plus icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_add_element_plus.png), and then select **Transform**.
    2. For Label, enter Transform Products to Assets and let the API name autofill.
    3. For Description, enter Maps each opportunity product to an asset record.
    4. Next to Source Data, click **+**. For Resource, select **Opportunity Products from Get\_Opportunity\_Products**.
    5. Next to Target Data, click **+**. For Data Type, select **Record**, select **Allow multiple values (collection)**, and for Object, select **Asset**. Then click **Create**.
    6. Next to Source Data, click **+** again. For Resource, select **$Record**.
        
        The opportunity that triggers the flow is now a second source, so you can map its fields.
    7. Map the fields. To map a field, click the circle next to the source field, and then click the circle next to the target field.
    8. Map Name to Name.
        
        The asset name combines the opportunity name and the product name, for example `Global Media - Generator Upgrade GenWatt Diesel 200kW`.
    9. Map the opportunity product's **Product2Id** to the asset's **Product2Id**.
    10. Map the opportunity product's **Quantity** to Asset's **Quantity**.
    11. Map the opportunity product's **UnitPrice** to the asset's Price.
    12. Map the $Record's (triggering opportunity) **AccountId** to the asset's **AccountId**.
    13. Map the $Record's (triggering opportunity) **CloseDate** to the asset's **PurchaseDate**.
6. Add a Create Records element that saves the assets.
    
    This step creates all the asset records in the collection, so the flow uses one database operation instead of one for each product.
    
    1. Click ![Add element plus icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_add_element_plus.png), and then select **Create Records**.
    2. For Label, enter Create Assets and let the API name autofill.
    3. For Description, enter Creates all the asset records at once.
    4. For How Many Records to Create, select **Multiple**.
    5. For Record Collection, select **Assets from Transform Products to Assets**.
        
        The collection of assets that the transform element outputs,
7. Save the flow and give it a descriptive name, such as Create Assets When an Opportunity Closes.
    
    1. For Description, enter Creates an asset for each product when an opportunity closes as won.
    
    ![Finished flow with the Start, Get Opportunity Products, Transform Products to Assets, and Create Assets elements](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/create_assets_from_closed_deal/create_assets_flow_canvas.png)
8. Test the flow in Test mode by using an opportunity that has related products.
9. Click **Activate**.
    
    A record-triggered flow runs only when it's active.
10. Test the flow again by moving a test opportunity that has test products to Closed Won and checking for new assets.

When an opportunity closes, the flow creates one asset for each product on the opportunity. To show what the customer owns on the account, add the Assets related list to the account page layout.

#### See Also

- [Transform Element](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_transform.htm&release=264.0.0&type=5 "Select the flow resources for mapping and transforming source data to target data. You can use the Transform element in screen flows, autolaunched flows with no triggers, activation-triggered flows, and record-triggered flows.")
- [Transform Data in a Flow](https://help.salesforce.com/s/articleView?id=platform.flow_build_logic_transform.htm&release=264.0.0&type=5 "Automate how you transform data between Salesforce and an external system using the Transform element. You can create mappings between the source and target data, or set fixed values for the target data.")
- [Get Records Element](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_data_get.htm&release=264.0.0&type=5 "The Get Records element finds all Salesforce or Marketing Object records that meet the filter and sort conditions and stores values from the retrieved records in variables. You can retrieve Salesforce standard and custom object records, or Marketing Object records, by using the Get Records element.")
- [Create Records Element](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_data_create.htm&release=264.0.0&type=5 "Create or update multiple Salesforce or Marketing Object records by using a record collection variable. Create or update exactly one Salesforce or Marketing Object record by using a record variable or other values from the flow.")