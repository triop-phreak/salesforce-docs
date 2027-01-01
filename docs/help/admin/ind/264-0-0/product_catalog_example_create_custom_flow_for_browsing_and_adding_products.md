---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4cb47246005309c9dc709da487914abd844a227d34de68380bdcf139e932ed34
title: Override Flow for Product Discovery
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_example_create_custom_flow_for_browsing_and_adding_products.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_example_create_custom_flow_for_browsing_and_adding_products.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6f6926411ae713f5ca697d4d52995e7f22da5629b7bfa8a697dc5c65825e4875
description: Use the Discover Products flow to select a catalog and then add products from the catalog to their associated record pages. The Discover Products flow is readily available with Product Discovery, and you can customize the flow beyond the available capabilities to meet your business needs.
products:
  - Revenue Cloud
release: "264"
---
# Override Flow for Product Discovery

Use the Discover Products flow to select a catalog and then add products from the catalog to their associated record pages. The Discover Products flow is readily available with Product Discovery, and you can customize the flow beyond the available capabilities to meet your business needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d134419e62">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d134419e62 ">To open, edit, or create a flow in Flow Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d134419e62 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

## Create an Apex Class That Creates a Context Data Input Record

The flow uses an Apex class that creates a list of ContextDataInput records that contain the object API name and the record ID. The flow then passes the list that contains additional context data to the Product List Page Container component. The component shows products and uses the additional context data, context definition, qualification rule procedure, and qualification rules to determine product eligibility.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important To use the quote and order fields to determine product eligibility, enable Transaction Management in your org, and also update the qualification rule procedure used for Product Discovery. See [Edit a Qualification Rule Procedure](https://help.salesforce.com/s/articleView?id=ind.product_catalog_manage_qual_rule_components.htm&release=264.0.0&type=5 "To fine-tune your qualification rules, modify or deactivate its components.") and [Configure Product Discovery Settings](https://help.salesforce.com/s/articleView?id=ind.qocal_set_up_product_discovery.htm&release=264.0.0&type=5 "Select the context definition, qualification procedure, and pricing procedure to populate the information that users see when they use Product Discovery. After you enable qualification and pricing procedures for Product Discovery, you can enable or disable them for the Product List, Product Details, or Product Bundle Details components.").

Create an Apex class that takes an object’s API name and record ID as input and returns [a list of ContextDataInput records](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/connect_requests_context_data_input.htm) as the output.

1. From Setup, in the Quick Find box, enter Apex Classes and select it.
2. Click **New**.
3. In the editor, customize and paste the code that creates additional context data for your records.
    
    ```java
    public class DiscoverProductFlowAction {
        
        // Define input parameters
        public class FlowInput {
            @InvocableVariable(required=false)
            public String objectApiName;
            
            @InvocableVariable(required=false)
            public String recordId;
        }
        
        // Define output parameters     
        public class FlowOutput {
            @InvocableVariable
            public runtime_industries_cpq.ContextDataInput[] additionalContextData;
        }
    
        // This method is invoked from a flow
        @InvocableMethod(label='Process Input' description='Creates the Array of ContextDataInput for additional Context Data')
        public static List<FlowOutput> generateAdditionalContextData(List<FlowInput> inputs) {
            String apiName;
            String recId;
            FlowOutput output = new FlowOutput();
            
            // Capture input from the flow
    		for(FlowInput input : inputs ){
                apiName = input.objectApiName;
                recId = input.recordId;
            }
    
            //Populate the ContextDataInput list to store additional context data
          	List<runtime_industries_cpq.ContextDataInput> listContextData = new List<runtime_industries_cpq.ContextDataInput>();
            runtime_industries_cpq.ContextDataInput cd1 = new runtime_industries_cpq.ContextDataInput();
            cd1.nodeName = 'Quote'; //Where Quote is the name of the node in the context definition.
            cd1.nodeData = new Map<String,Object>();
            cd1.nodeData.put('id',recId);       
            listContextData.add(cd1);
            
            // Return the additional Context Data to a flow
            output.additionalContextData = listContextData;
            return new List<FlowOutput>{output};       
        }
    }
    ```
4. Save your changes.

## Create a Custom Discover Products Flow

The preconfigured Discover Products flow first identifies the number of catalogs available for the user. If a default catalog is selected on the Product Discovery settings page, then the catalog automatically appears when the user initiates the flow. Next, the flow passes the objectApiName and recordId of the record that the flow is invoked from, to the Apex class to generate additional context data. Then, the flow uses the selected catalog and additional context data in the Product List Page Container component, which shows the products that users can add to quotes and orders.

Use the Product List Page component to add product lists to any object, including quotes and orders, or in custom components. The Product List Page component provides you greater flexibility to customize the display and the action label of the product list according to your specific needs.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note

When you add the Product List Page component onto your custom Lightning Web Component, enable communication between them by subscribing the custom component to the `productDiscovery_notification` message channel of Lightning Message Service. Then, customize the actions for the events sent from the channel based on your business needs. For more information, see [Subscribe and Unsubscribe from a Message Channel](https://developer.salesforce.com/docs/platform/lwc/guide/use-message-channel-subscribe.html).

1. From Setup, in the Quick Find box, enter Flows and select it.
2. To open the preconfigured flow, click **Discover Products**.
3. Click **Save as New Flow** on the header of the flow page, and enter a flow label and a flow API name.
4. Save your changes.

You can now customize the flow.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note

Updating or disabling existing parameters inherited from Discover Products flow leads to undesirable behavior or errors. It’s recommend to create new parameters to customize the Flow for specific use cases

After you create the flow, select it on the Product Discovery Settings page to automatically launch the flow when users click the Browse Catalogs button from quote and order pages. Alternatively, map the flow to its associated action button for your record pages.

#### See Also

- [Product Discovery Component Properties](https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_discovery_component_properties.htm&release=264.0.0&type=5 "Use the Product Discovery component properties to show only the information and options that your users need.")

### Include Additional Fields in Your Flow

To show additional standard or custom product fields in your overridden flow, create a collection variable that contains these fields and then select the variable on the properties panel on the product list container component.

1. From Setup, in the Quick Find box, enter Flows and select it.
2. Open your overridden flow.
3. Create a flow collection variable.
    
    You can associate the collection variable with product fields in an Assignment element.
    
    1. From the toolbox manager, click **New Resource**.
    2. Select **Variable** as the resource type.
    3. Enter an API name and a description for the variable.
    4. Select **Text** as the data type.
    5. To convert the variable into a collection variable that can store multiple values, select **Allow multiple values (collection)**.
    6. Save your changes.
4. To assign values to the collection variable, add an Assignment element before the Product List Page flow screen component.
    
    1. Enter a name, an API name, and a description for the Assignment element.
    2. In Variable, enter the API name of the flow collection variable.
    3. Select **Add** as your operator.
    4. Specify the product field API name as a value for the variable.
        
        For example, to add the Specification Type field of the product object as a value for the collection variable, enter Product2.SpecificationType.
    
    You can include up to 3 additional product fields.
5. Select the collection variable on the Product List Container flow screen component.
    1. Open the flow screen component.
    2. To access the properties panel, click the Product List Container component on the Edit Screen page.
    3. In the Additional Fields property, enter the API name of the collection variable.
    4. Click **Done**.
6. Save your flow.

## Discover Products Flow Update for Ramped Segments

If your org uses a custom Discover Products flow and you want to enable upgraded group ramp support, complete these steps.

1. From Setup, in the Quick Find box, enter Flows and select it.
2. Open the custom Discover Products flow.
3. Rearrange the nodes in the Discover Products flow.
    
    In your custom Discover Products flow, move the Ramped Group node so that it appears after the catalog selection node, and before the Product List node.
4. Configure the Select Ramp Segments node.
    1. Click the **Select Ramp Segments** node.
    2. Click the node again to open its settings.
    3. In Advanced, set the **Discover Products context** output variable.
    4. Save the node.
5. Update the **Product List** node settings.
    1. Click the **Product List** node.
    2. In Advanced, locate the **Revisited Screen Values** field.
    3. Change the value from **Use values from when the user last visited this screen** to **Refresh inputs to incorporate changes elsewhere in the flow**.
    4. Save the node.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_tip.png)

Tip Refer to the Discovery Products flow to ensure your customized flow is in sync with the latest update