---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3b0abbc4cfdecfefeac60e11441cddad1dba562e3d7802d12096294bfa7d9060
title: RepricingInterface
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_repricinginterface_656931.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_repricinginterface_656931.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2629e2188002229853f44ac69e37b21a5ad2060fa42a675c22db8a301953f91b
description: This service can reprice several object types related to Orders, Quotes, and Opportunities.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# RepricingInterface

This service can reprice several object types related to Orders, Quotes, and Opportunities.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

The out-of-the-box RepricingElementServiceImplementation bypasses the full pricing plan, such as Attribute-Based Pricing and other custom pricing plan steps. However, while it executes the default pricing logic, ApplyContextDiscounts, ApplyOfferAdjustments, and ApplyPromotionAdjustments work only if they’re activated in the pricing plan definition.

Support Attribute-Based Pricing or custom pricing steps with a custom Repricing interface implementation.

- Order
- Quote
- Opportunity
- Account
- Order item
- Quote line item
- Opportunity line item
- Promotions applied
- Offer adjustments

**Type**

Strongly typed

**Triggered When**

Triggered by a schedule that you define.

**Called In**

Not applicable

**Signature**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d274368e105">
            <p style="margin-bottom:0;">Access</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d274368e110">
            <p style="margin-bottom:0;">Signature</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d274368e105 ">
            <p style="margin-bottom:0;">global</p>
          </td>
          <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d274368e110 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">void repriceLineItems(Map&lt;String,Object&gt; input, Map&lt;String,Object&gt; output);</code></pre>
          </td>
        </tr>
      </tbody>
    </table>

**Default Implementation**

DefaultRepricingImplementationDefaultRepricingImplementation

**Other Implementations**

RepricingElementServiceImplementationRepricingElementServiceImplementation

**Input Parameters**

objectList

Type: List<SObject>

(Required) List of sObjects to be repriced.

repriceProvidedLineItemsOnly

Type: Boolean

(Optional) Set to true if you want only line items to be repriced.

**Output Parameters**

No data returned in output object

**Sample Implementations**

Reprice all orders using a batch job.

```
RepricingBatchProcessor repricingBatchJob = new RepricingBatchProcessor(Order);		      
ID batchprocessid = Database.executeBatch(repricingBatchJob,1);
```

Reprice all accounts using a batch job.

```
RepricingBatchProcessor repricingBatchJob = new RepricingBatchProcessor('Account');               			           
ID batchprocessid = Database.executeBatch(repricingBatchJob,1);
```

Using the API, reprice a particular order, quote, or opportunity (you must specify the ID).

```
List<Order/Quote/Opportunity> a = SELECT Id FROM Order/Quote/Opportunity WHERE Id='0011I00000DBYUK';
Map<String,Object> repricingInput = new Map<String,Object>{'objectList' => a};
Map<String,Object> repricingOutput = new Map<String,Object>();
Map<String,Object> repricingOptions = new Map<String,Object>();
VOIInvoker voi = VOIInvoker.getInstance();
voi.invoke('Repricing', 'repriceLineItems', repricingInput, repricingOutput, repricingOptions);
```

Using the API, reprice a specified order item, quote line item, or opportunity line item ID.

```
List<OrderItem/OpportunityLineItem/QuoteLineItem> a = [SELECT Id,RootItemId__c From OrderItem/OpportunityLineItem/QuoteLineItem WHERE Id='8021I000001rzmlQAA'];
Map<String,Object> repricingInput = new Map<String,Object>{'objectList' => a};
repricingInput.put('repriceProvidedLineItemsOnly';, true);// mark it false , if the whole bundle associated with this ItemId needs to get repriced or it will reprice only the specified itemId
Map<String,Object> repricingOutput = new Map<String,Object>();
Map<String,Object> repricingOptions = new Map<String,Object>();
VOIInvoker voi = VOIInvoker.getInstance();
voi.invoke('Repricing', 'repriceLineItems', repricingInput, repricingOutput, repricingOptions);
```

Using the API, reprice a specified asset.

```
List<Asset> a = [SELECT Id,RootItemId__c From Asset WHERE Id='8021I000001rzmlQAA'];
Map<String,Object> repricingInput = new Map<String,Object>{'objectList' => a};
repricingInput.put('repriceProvidedLineItemsOnly', true);// mark it false , if the whole bundle associated with this ItemId needs to get repriced, or it will reprice only the specified itemId
Map<String,Object> repricingOutput = new Map<String,Object>();
Map<String,Object> repricingOptions = new Map<String,Object>();
VOIInvoker voi = VOIInvoker.getInstance();
voi.invoke('Repricing', 'repriceLineItems', repricingInput, repricingOutput, repricingOptions);	
```

Using the API, reprice a specified account.

```
List<Account> a = SELECT Id FROM Account WHERE Id='0011I00000DBYUK';
Map<String,Object> repricingInput = new Map<String,Object>{'objectList' => a};
Map<String,Object> repricingOutput = new Map<String,Object>();
Map<String,Object> repricingOptions = new Map<String,Object>();
VOIInvoker voi = VOIInvoker.getInstance();
voi.invoke('Repricing', 'repriceLineItems', repricingInput, repricingOutput, repricingOptions);
```