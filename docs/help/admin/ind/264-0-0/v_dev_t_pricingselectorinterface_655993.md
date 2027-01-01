---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dd3bb780bcbda5b02731c164d36a05f4cf5cb67a88ff793a408e5d66b8988050
title: PricingSelectorInterface
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_pricingselectorinterface_655993.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_pricingselectorinterface_655993.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ff33fb5770a99e1cb624c2e20bb9d4396374e64c0e34159b6cc8568bb946ab2b
description: Queries for associated Opportunity, Quote, Order, or Account Pricing records related to the cart line items or asset records. These records adjust the base price based on effectivity dates during pricing or repricing.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# PricingSelectorInterface

Queries for associated Opportunity, Quote, Order, or Account Pricing records related to the cart line items or asset records. These records adjust the base price based on effectivity dates during pricing or repricing.

**Type**

Loosely typed

**Triggered When**

This interface is triggered by the pricing of line items in the CPQ UI or repricing of assets in the asset viewer.

**Called In**

DefaultPricingPlanImplementation, RepricingElementServiceImplementation, or PricingElementServiceImplementation

**Signature**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d296342e74">
            <p style="margin-bottom:0;">Access</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d296342e80">
            <p style="margin-bottom:0;">Signature</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d296342e74 ">
            <p style="margin-bottom:0;">global</p>
          </td>

          <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d296342e80 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">Boolean invokeMethod(String methodName, Map&lt;String, Object&gt; input, Map&lt;String, Object&gt; output, Map&lt;String, Object&gt; options);</code></pre>
          </td>

        </tr>
      </tbody>
    </table>

**Default Implementation**

PricingComponentSelectorPricingComponentSelector

**Other Implementations**

None. Creating other implementations is not recommended.

**Input and Output**

methodName: getLineItemPricingAdjustments

- input: Map<String, Object>
    
    - Param: ItemObjectName, Type: String, Value: Line item name (OpportunityLineItem, QuoteLineItem, OrderItem, Asset)
    - Param: ItemIds, Type: List<Id>, Value: List of line item row Ids
    - Param: ParentId, Type: Id, Value: Row Id of the parent Opportunity, Quote, Order, or Account
    - Optional param: WhereClause, Type: String, Value: Filter condition appended via AND to the query filter in addition to the line item Ids
    - Optional param: SortBy, Type: String, Value: Field name to sort by, default is Sequence\_\_c
- output: Map<String, Object> ContextValue
    
    - Param: priceAdjustmentMap, Type: Map<Id, List<SObject>>, Value: Map of list of adjustment SObjects keyed by line item row Id
- options: Map<String, Object>
    
    - Param: AdditionalQueryFields, Type: String, Value: Comma-separated string of line item fields to be included in the line item query
    - Param: IncludeParentOnlyAdjs, Type: Boolean, Value: True or false flag to include adjustment records associated with the parent Opportunity, Quote, Order, or Account, default is false