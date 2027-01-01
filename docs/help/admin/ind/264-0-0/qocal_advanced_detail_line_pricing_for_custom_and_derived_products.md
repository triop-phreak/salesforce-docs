---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f506e6e0340301d403cc8fe2650cc625d6cb20179af4add35cef3fc96493d559
title: Use Advanced Transaction Detail Line Pricing to Map Custom Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_advanced_detail_line_pricing_for_custom_and_derived_products.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_advanced_detail_line_pricing_for_custom_and_derived_products.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 754c705b7fae365d670d9a823383608ea687dee659831d00e0ccbdfe4f085281
description: Users can update custom fields on sales transaction items or sales transaction item details through pricing procedures by using the Advanced Detail Line Pricing feature. With this feature, users no longer need to use custom triggers or flows to update those fields. This feature is useful for amendment, renewal, and cancellation use cases.
products:
  - Revenue Cloud
release: "264"
---
# Use Advanced Transaction Detail Line Pricing to Map Custom Fields

Users can update custom fields on sales transaction items or sales transaction item details through pricing procedures by using the Advanced Detail Line Pricing feature. With this feature, users no longer need to use custom triggers or flows to update those fields. This feature is useful for amendment, renewal, and cancellation use cases.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d178363e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d178363e74 ">To set up and use advanced detail line pricing:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d178363e74 ">
              <p>Salesforce admin</p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;">Pricing Design Time User permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin, complete these tasks.

- To turn on the Advanced Detail Line Pricing feature, in Setup, find and select **Revenue Settings**, and then turn on the **Advanced Detail Line Pricing** setting.
- Configure your [pricing procedure](https://help.salesforce.com/s/articleView?id=ind.pricing_configure_pricing_procedure.htm&type=5&language=en_US).

- **[Add Context Tag Mappings to the Pricing Procedure Map Line Item Element Using JSON](https://help.salesforce.com/s/articleView?id=ind.qocal_advanced_line_pricing_map_line_json_task.htm&release=264.0.0&type=5)**  
    To configure a pricing procedure to use advanced detail line pricing, copy and paste the map line item JSON to a pricing procedure in Revenue Pricing.
- **[Add Context Tag Mappings to the Discovery Procedure Map Line Item Element Using JSON](https://help.salesforce.com/s/articleView?id=ind.qocal_advanced_line_discovery_map_line_json_task.htm&release=264.0.0&type=5)**  
    To configure a discovery procedure to use advanced detail line pricing with derived-pricing products, copy and paste the map line item for derived pricing JSON to a discovery procedure in Revenue Pricing.
- **[Advanced Detail Line Pricing Limits](https://help.salesforce.com/s/articleView?id=ind.pricing_advanced_detail_line_pricing_limits.htm&release=264.0.0&type=5)**  
    Before you add the Advanced Detail Line Pricing element to a pricing procedure, review these limitations and configuration requirements.

## Update Revenue Pricing Procedure

To configure advanced detail line pricing, modify your revenue pricing procedure.

1. From the App Launcher, find and select **Pricing Procedures**, and then select a pricing procedure to update.
2. Modify the pricing procedure by adding a new map line item element as the second element next to the pricing setting in the pricing procedure.
3. Add context tag mappings to the map line item. <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <tbody><tr class="">
              <th style="vertical-align:top;" headers="d178363e188-option" id="d178363e192">
                <p><strong>Input Variable</strong></p>
              </th>

              <td style="vertical-align:top;" headers="d178363e188-desc d178363e192">
                <p><strong>Output Variable</strong></p>
              </td>

            </tr>
            <tr class="">
              <th style="vertical-align:top;" headers="d178363e188-option" id="d178363e209">
                <p>LineItem</p>
              </th>

              <td style="vertical-align:top;" headers="d178363e188-desc d178363e209">
                <p>SalesTrxnItemDetailSource</p>
              </td>

            </tr>
            <tr class="">
              <th style="vertical-align:top;" headers="d178363e188-option" id="d178363e224">
                <p>LineItemQuantity</p>
              </th>

              <td style="vertical-align:top;" headers="d178363e188-desc d178363e224">
                <p>ItemDetailQuantity</p>
              </td>

            </tr>
            <tr class="">
              <th style="vertical-align:top;" headers="d178363e188-option" id="d178363e239">
                <p>NetUnitPrice</p>
              </th>

              <td style="vertical-align:top;" headers="d178363e188-desc d178363e239">
                <p>ItemDetailNetUnitPrice</p>
              </td>

            </tr>
            <tr class="">
              <th style="vertical-align:top;" headers="d178363e188-option" id="d178363e254">
                <p>price_water_fall</p>
              </th>

              <td style="vertical-align:top;" headers="d178363e188-desc d178363e254">
                <p>DetailPriceWaterfallIdentifier</p>
              </td>

            </tr>
            <tr class="">
              <th style="vertical-align:top;" headers="d178363e188-option" id="d178363e270">
                <p>InputUnitPrice</p>
              </th>

              <td style="vertical-align:top;" headers="d178363e188-desc d178363e270">
                <p>ItemDetailUnitPrice</p>
              </td>

            </tr>
            <tr class="">
              <th style="vertical-align:top;" headers="d178363e188-option" id="d178363e285">
                <p>ItemBillingReference</p>
              </th>

              <td style="vertical-align:top;" headers="d178363e188-desc d178363e285">
                <p>ItemDetailBillingReference</p>
              </td>

            </tr>
            <tr class="">
              <th style="vertical-align:top;" headers="d178363e188-option" id="d178363e300">
                <p>ItemNetTotalPrice</p>
              </th>

              <td style="vertical-align:top;" headers="d178363e188-desc d178363e300">
                <p>ItemDetailTotalPrice</p>
              </td>

            </tr>
            <tr class="">
              <th style="vertical-align:top;" headers="d178363e188-option" id="d178363e315">
                <p>TotalLineAmount</p>
              </th>

              <td style="vertical-align:top;" headers="d178363e188-desc d178363e315">
                <p>ItemDetailTotalLineAmount</p>
              </td>

            </tr>
            <tr class="">
              <th style="vertical-align:top;" headers="d178363e188-option" id="d178363e330">
                <p>EffectiveFrom</p>
              </th>

              <td style="vertical-align:top;" headers="d178363e188-desc d178363e330">
                <p>ItemDetailEffectiveFrom__std</p>
              </td>

            </tr>
            <tr class="">
              <th style="vertical-align:top;" headers="d178363e188-option" id="d178363e345">
                <p>EffectiveTo</p>
              </th>

              <td style="vertical-align:top;" headers="d178363e188-desc d178363e345">
                <p>ItemDetailEffectiveTo__std</p>
              </td>

            </tr>
            <tr class="">
              <th style="vertical-align:top;" headers="d178363e188-option" id="d178363e361">
                <p>PricingTermCount</p>
              </th>

              <td style="vertical-align:top;" headers="d178363e188-desc d178363e361">
                <p>ItemDetailPricingTermCount__std</p>
              </td>

            </tr>
            <tr class="">
              <th style="vertical-align:top;" headers="d178363e188-option" id="d178363e376">
                <p>itemTransientEndDate</p>
              </th>

              <td style="vertical-align:top;" headers="d178363e188-desc d178363e376">
                <p>ItemDetailTransientEndDate__std</p>
              </td>

            </tr>
            <tr class="">
              <th style="vertical-align:top;" headers="d178363e188-option" id="d178363e391">
                <p>ItemPricingSource</p>
              </th>

              <td style="vertical-align:top;" headers="d178363e188-desc d178363e391">
                <p>ItemDetailPricingSource__std</p>
              </td>

            </tr>
            <tr class="">
              <th style="vertical-align:top;" headers="d178363e188-option" id="d178363e406">
                <p>DerivedPricingAttribute</p>
              </th>

              <td style="vertical-align:top;" headers="d178363e188-desc d178363e406">
                <p>ItemDetailDerivedPricingAttribute__std</p>
              </td>

            </tr>
            <tr class="">
              <th style="vertical-align:top;" headers="d178363e188-option" id="d178363e421">
                <p>ItemGroupSummarySubtotal</p>
              </th>

              <td style="vertical-align:top;" headers="d178363e188-desc d178363e421">
                <p>ItemDetailGroupSummaryTotal__std</p>
              </td>

            </tr>
            <tr class="">
              <th style="vertical-align:top;" headers="d178363e188-option" id="d178363e436">
                <p>ListPrice</p>
              </th>

              <td style="vertical-align:top;" headers="d178363e188-desc d178363e436">
                <p>ItemDetailListPrice__std</p>
              </td>

            </tr>
            <tr class="">
              <th style="vertical-align:top;" headers="d178363e188-option" id="d178363e452">
                <p>IsContracted</p>
              </th>

              <td style="vertical-align:top;" headers="d178363e188-desc d178363e452">
                <p>ItemDetailIsContracted__std</p>
              </td>

            </tr>
            <tr class="">
              <th style="vertical-align:top;" headers="d178363e188-option" id="d178363e467">
                <p>ItemContractPrice</p>
              </th>

              <td style="vertical-align:top;" headers="d178363e188-desc d178363e467">
                <p>ItemDetailContractPrice__std</p>
              </td>

            </tr>
            <tr class="">
              <th style="vertical-align:top;" headers="d178363e188-option" id="d178363e482">
                <p>STI_TenantName__c</p>
              </th>

              <td style="vertical-align:top;" headers="d178363e188-desc d178363e482">
                <p>STID_TenantName__c</p>
              </td>

            </tr>
          </tbody></table>
    
    After adding the context tag mappings, you’ll see the default mappings between SalesTransaction and SalesTransactionItemDetail with updated context definitions.

## Update Derived Pricing Discovery Procedure

If you're using derived pricing, make additional changes to your discovery procedure after completing changes to your revenue pricing procedure. These changes are necessary to determine valid contributing and derived products.

1. From the App Launcher, find and select **Discovery Procedures**, and then select a discovery procedure to update.
2. Add two new elements to the discovery procedure to price derived products: Discovery Settings and Map Line Item.
    
    Add these variables to discovery settings.
    
    - Input Variable: Line Item
    - Output Variable: LineItem
    
    Add these variables to the map line item.
    
    - Input Variable: SalesTransactionItem
    - Output Variable: SalesTransactionItemDetail
    
    Add these additional variables to the map line item.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <tbody><tr class="">
              <th style="vertical-align:top;" headers="d178363e553-option" id="d178363e557">
                <p><strong>Input Variable</strong></p>
              </th>

              <td style="vertical-align:top;" headers="d178363e553-desc d178363e557">
                <p><strong>Output Variable</strong></p>
              </td>

            </tr>
            <tr class="">
              <th style="vertical-align:top;" headers="d178363e553-option" id="d178363e574">
                <p>LineItem</p>
              </th>

              <td style="vertical-align:top;" headers="d178363e553-desc d178363e574">
                <p>SalesTrxnItemDetailSource</p>
              </td>

            </tr>
            <tr class="">
              <th style="vertical-align:top;" headers="d178363e553-option" id="d178363e589">
                <p>EffectiveFrom</p>
              </th>

              <td style="vertical-align:top;" headers="d178363e553-desc d178363e589">
                <p>ItemDetailEffectiveFrom__std</p>
              </td>

            </tr>
            <tr class="">
              <th style="vertical-align:top;" headers="d178363e553-option" id="d178363e604">
                <p>EffectiveTo</p>
              </th>

              <td style="vertical-align:top;" headers="d178363e553-desc d178363e604">
                <p>ItemDetailEffectiveTo__std</p>
              </td>

            </tr>
            <tr class="">
              <th style="vertical-align:top;" headers="d178363e553-option" id="d178363e619">
                <p>DerivedPricingAttribute</p>
              </th>

              <td style="vertical-align:top;" headers="d178363e553-desc d178363e619">
                <p>ItemDetailDerivedPricingAttribute__std</p>
              </td>

            </tr>
          </tbody></table>
3. Support custom fields by using pricing procedures for amend, renew, and cancel (ARC) use cases.
    
    Custom field setup is applicable if you use ARC APIs and want to use custom fields.
    
    1. Add [custom fields](https://help.salesforce.com/s/articleView?id=platform.adding_fields.htm&type=5&language=en_US) to the QuoteLineItem, QuoteLineItem Detail, OrderProduct, and OrderProductDetails objects.
    2. In the [context definition](https://help.salesforce.com/s/articleView?id=ind.context_service_add_context_mapping.htm&type=5&language=en_US), create an entry for these custom fields in both SalesTransactionItem and SalesTransactionItemDetail nodes.
    3. Create the [required mappings](https://help.salesforce.com/s/articleView?id=ind.context_service_map_context_definitions.htm&type=5&language=en_US) in QuoteEntitiesMapping and OrderEntitiesMapping.
4. Modify the revenue pricing procedure for custom fields.
    1. In the pricing procedure, [modify the MapLineItem](https://help.salesforce.com/s/articleView?id=ind.pricing_map_context_tags_in_pricing_procedures.htm&type=5&language=en_US) element to add a mapping between SalesTransactionItem.CustomField and SalesTransactionItemDetail.CustomField.
    2. Create any necessary customization elements within the pricing procedure to assign a value to SalesTransactionItem.CustomField.
        
        The pricing procedure automatically detects if a specific line has detail entries and writes to SalesTransactionItemDetail.CustomField if they exist. Otherwise, it writes to SalesTransactionItem.CustomField.
        
        During new sale transactions, CustomField on SalesTransactionItem is populated. For ARC scenarios with detail lines, the detail line is written to CustomField on SalesTransactionItemDetail. If no detail lines are created for ARC, the detail line is it written to CustomField on SalesTransactionItem.
5. To write custom fields on QuoteLineItem or OrderProducts with detail lines, complete this additional setup involving procedure plans and Apex classes.
    1. Enable a procedure plan. In Setup, find and select **Revenue Settings**, and turn on the **Procedure Plan Orchestration for Pricing** setting.
    2. [Create a procedure plan](https://help.salesforce.com/s/articleView?id=ind.pricing_create_procedure_plan_defintions_templates.htm&type=5&language=en_US) for the quote and order.
    3. In the procedure plan, verify all steps include the MapLineItem element. [Modify the mappings](https://help.salesforce.com/s/articleView?id=ind.pricing_create_a_custom_procedure_plan_definition.htm&type=5&language=en_US) based on the fields used in the pricing procedure.
    4. Use this ApexCustomFieldHandler Apex class example, which you can enhance to update multiple custom fields if required. This class queries SalesTransactionItem and SalesTransactionItemDetail nodes, extracts custom field values from detail items, and then updates the corresponding custom fields on SalesTransactionItem.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example

```java
global class ApexCustomFieldHandler implements RevSignaling.SignalingApexProcessor {

    public virtual class BaseException extends Exception {}
    public class OtherException extends BaseException {}
    
    public RevSignaling.TransactionResponse execute(RevSignaling.TransactionRequest request) {
        
        String contextId = request.ctxInstanceId;
        Context.IndustriesContext industriesContext = new Context.IndustriesContext();
        

        // STEP 2 - Query SalesTransactionItem nodes
        Map<String, Object> inputQueryItem = new Map<String, Object>{
            'contextId' => contextId,
            'tags' => new List<String>{ 'SalesTransactionItem', 'SalesTransactionItemDetail' }
        };
        Map<String, Object> itemQueryOutput = industriesContext.queryTags(inputQueryItem);
        Map<String, Object> itemQueryResult = (Map<String, Object>) itemQueryOutput.get('queryResult');
        List<Object> itemData = (List<Object>) itemQueryResult.get('SalesTransactionItem');
        List<Object> itemDetailData = (List<Object>) itemQueryResult.get('SalesTransactionItemDetail');


        Map<String, String> salesTransactionItemIdToCustomAggregatedValue = new Map<String, String>();
        
        // STEP 3 - Custom Field Value from SalesTransactionItemDetail
        for(Object itemDetailObj : itemDetailData) {
            Map<String, Object> itemDetailNode = (Map<String, Object>) itemDetailObj;
            Map<String, Object> detailTagMap = (Map<String, Object>) itemDetailNode.get('tagValue');
            
            String lineItemId = (String)((Map<String, Object>) detailTagMap.get('SalesTrxnItemDetailParent')).get('tagValue');
            String cfValue = (String)((Map<String, Object>) detailTagMap.get('STID_TenantName__c')).get('tagValue');
            
            System.debug('Custom Field Value for Detail Item' + cfValue);
            if(cfValue != null) {
                salesTransactionItemIdToCustomAggregatedValue.put(lineItemId, cfValue);
            }
        }


        // STEP 4 - Build update list
        List<Map<String, Object>> itemNodeUpdates = new List<Map<String, Object>>();

        for (Object itemObj : itemData) {
            Map<String, Object> itemNode = (Map<String, Object>) itemObj;
            Map<String, Object> tagMap = (Map<String, Object>) itemNode.get('tagValue');
            
            String lineItemId = (String)((Map<String, Object>) tagMap.get('LineItem')).get('tagValue');
            
            List<Object> dataPath = (List<Object>) itemNode.get('dataPath');

            dataPath.remove(0); // Remove contextId

            itemNodeUpdates.add(new Map<String, Object>{
                'nodePath' => new Map<String, Object>{ 'dataPath' => dataPath },
                'attributes' => new List<Object>{
                    new Map<String, Object>{
                        'attributeName' => 'STI_TenantName__c',
                        'attributeValue' => salesTransactionItemIdToCustomAggregatedValue.get(lineItemId)
                    }
                }
            });
        }

        // STEP 5 - Create collection context update
        if (!itemNodeUpdates.isEmpty()) {
            Map<String, Object> updateInput = new Map<String, Object>{
                'contextId' => contextId,
                'nodePathAndAttributes' => itemNodeUpdates
            };
            
            //Step 6 - Update context
            System.debug('--- PREHOOK: SUBMITTING CONTEXT UPDATE ---');
            System.debug(JSON.serializePretty(updateInput));
            industriesContext.updateContextAttributes(updateInput);
        }

        RevSignaling.TransactionResponse response = new RevSignaling.TransactionResponse();
        response.status = RevSignaling.TransactionStatus.SUCCESS;
        return response;
    }
}
```

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important To add custom field information to Asset State Period and Asset Action Source, create appropriate [cross-context mappings](https://help.salesforce.com/s/articleView?id=ind.context_service_map_context_definitions.htm&type=5&language=en_US).