---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 46b8254b97f101e97e2dcb9028ef5d41b1cac0d65728541b2b0d27b0039ccc9c
title: Show Promotions Based on Transaction Currency in Multicurrency Orgs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/revenue_promotions_transaction_currency.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.revenue_promotions_transaction_currency.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3d669e0b013651d1c9876c5a026d7f7b12c077950e89e373b4774e89edc7d527
description: Complete this optional setup to show promotions based on the transaction's currency. By default, when you use multiple currencies in Salesforce, the Browse Catalogs window shows promotions based on the currency of the account associated with the transaction.
products:
  - Revenue Cloud
release: "264"
---
# Show Promotions Based on Transaction Currency in Multicurrency Orgs

Complete this optional setup to show promotions based on the transaction's currency. By default, when you use multiple currencies in Salesforce, the Browse Catalogs window shows promotions based on the currency of the account associated with the transaction.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d72756e81">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d72756e81 ">To customize context definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d72756e81 ">Context Service Admin</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d72756e81 ">To customize flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d72756e81 ">Manage Flows</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important

You can show promotions based on the transaction currency only if you haven’t [set up channel-based promotions](https://help.salesforce.com/s/articleView?id=ind.revenue_promotions_set_up_channels.htm&release=264.0.0&type=5 "Complete this optional setup so your pricing designers can define promotion eligibility based on channels. After setup, Revenue Cloud shows promotions to sales reps, partners, and customers only when they transact from an eligible channel. For example, a company that sells in person, by phone, and on its website can offer different promotions based on where the sale occurs.").

## Configure the Product Discovery Context Definition

Change the definition to show promotions based on the transaction currency.

1. Edit your extended Product Discovery context definition.
    1. From Setup, find and select **Context Definitions**.
    2. Click **Custom Definitions**.
    3. Click your extended Product Discovery context definition.
        
        If you’re using the prebuilt context definition, [extend your ProductDiscoveryContext context definition](https://help.salesforce.com/s/articleView?id=ind.product_catalog_extend_productdiscoverycontext_context_definition.htm&type=5&language=en_US).
    4. Click **Edit**.
2. On the Edit Context Definitions page, click **Next**.
3. On the Edit Structure page, click ![Add Sibling Node](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/revenue_promotions/Add_Sibling_Node.png) next to Promotion\_\_std.
4. For name, enter Transaction\_\_c, and click **Next**.
5. Click **Transaction\_\_c**.
6. Click **Add Attributes** and add the currency details.
    1. For name, enter ccycode\_\_c.
    2. For Type, select **INPUT OUTPUT**
    3. For Data Type, select **STRING**.
7. Click **Add Attributes** and add the account details.
    1. For name, enter accountId\_\_c.
    2. For Type, select **INPUT OUTPUT**.
    3. For Data Type, select **STRING**.
8. Click **Add Attributes** and add the ID details.
    1. For name, enter id\_\_c.
    2. For Type, select **INPUT OUTPUT**.
    3. For Data Type, select **STRING**.
9. Click **Next**.
10. On the Edit Attribute Tags page, add the attribute names as tag names.
    1. Next to accountId\_\_c, click **Add Tags**.
    2. For tag name, enter accountId\_\_c.
    3. Click **Done**.
    4. Repeat these steps to add tags for ccycode\_\_c and id\_\_c.
        
        Use the attribute name as the tag name.
    5. Save your changes.

## Create a Custom Promotions Mapping

1. Open the Map Data tab.
2. Next to ProductDiscoveryPromoMapping, click ![Context Definitions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/revenue_promotions/Context_Definitions.png) and select **Clone**.
3. Enter a name, and save your changes.
4. Delete the mapping between the Account node and the SalesTransaction node.
5. Map these nodes and attributes.
    
     
    | Product Discovery Context | Sales Transaction Context |
    | --- | --- |
    | Transaction\_\_c | SalesTransaction |
    | ccycode\_\_c | CurrencyIsoCode |
    | accountId\_\_c | Account |
6. Save your changes.
7. Next to ProductDiscoveryMapping, click ![Context Definitions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/revenue_promotions/Context_Definitions.png) and select **Edit Input Mapping**.
8. Click **Generate Node Mappings**.
9. In the Generate node mappings window, click **Retain and Generate**.
10. Save your changes.
11. Activate your context definition.

## Create an Apex Class

Create an Apex class for a flow action.

1. Click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/revenue_promotions/Setup_Icon.png) and select **Developer Console**.
2. Select **File** | **New** | **Apex Class**.
3. For name, enter DiscoverProductFlowAction.
4. Add this code, and save your changes.
    
    ```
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
            String objectApiName;
            String recordId;
            String ccyCode;
            String accountId;
            Quote quoteObject;
            Order orderObject;
            FlowOutput output = new FlowOutput();
            
            // Capture input from the flow
    		for(FlowInput input : inputs ){
                objectApiName = input.objectApiName;
                recordId = input.recordId;
            }
            
            //Write logic to Query Currency from Transaction Entity
            if(objectApiName == 'Quote') {
                quoteObject = [SELECT CurrencyIsoCode,AccountId FROM Quote WHERE Id = :recordId LIMIT 1][0];
                ccyCode = quoteObject.CurrencyIsoCode;
                accountId =  quoteObject.AccountId;       
            } else if(objectApiName == 'Order') {
                orderObject = [SELECT CurrencyIsoCode,AccountId FROM Order WHERE Id = :recordId LIMIT 1];
                ccyCode = orderObject.CurrencyIsoCode;
                accountId =  orderObject.AccountId;   
            }
    
            //Populate the ContextDataInput list to store additional context data
          	List<runtime_industries_cpq.ContextDataInput> listContextData = new List<runtime_industries_cpq.ContextDataInput>();
            runtime_industries_cpq.ContextDataInput cd1 = new runtime_industries_cpq.ContextDataInput();
            cd1.nodeName = 'Transaction'; //Where Quote is the name of the node in the context definition.
            cd1.nodeData = new Map<String,Object>();
            cd1.nodeData.put('id',recordId);  
            cd1.nodeData.put('ccycode',ccyCode); 
            cd1.nodeData.put('accountId',accountId); 
            listContextData.add(cd1);
            
            // Return the additional Context Data to a flow
            output.additionalContextData = listContextData;
            return new List<FlowOutput>{output};       
        }
    }
    ```

## Customize the Product Discovery Flow

1. In Setup, find and select **Flows**.
2. Open your Product Discovery flow.
    
    If you’re using the default flow, open Discover Products.
3. Before the Product list screen element, click ![Add Element](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/revenue_promotions/add_element.png) and select **Action**.
4. Enter a label and API name.
5. Find and select **DiscoverProductFlowAction**.
6. Turn on **objectAPIName**, and enter objectAPIName as its value.
7. Turn on **recordId**, and enter recordId as its value.
8. Save your changes.
9. Click **Product list**.
10. Click **Product List Page Container**.
11. For the Context Data Input Array attribute, select the output of the action.
12. Save your changes.
13. Activate the flow.