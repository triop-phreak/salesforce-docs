---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 24df006096cd1352dd6f63f41396f7bacd2c8524e35c5fbca7647121824c0555
title: Use CpqCartDocument
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/use-cart-document-cpq.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/use-cart-document-cpq.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 65546108d4830b9ea0b1dcff8cc67afc91de36932838b9584dc9e41dae3c8e88
products:
  - Industry Solutions
---
# Use CpqCartDocument

The CpqCartDocument is a trimmed and flexible JSON structure that you can use in the CPQ on Core services. You can then use the output JSON to send responses to upper layer APIs such as the Digital Commerce APIs.

## Key Capabilities

- Cart Field Management: Manage and update cart-level fields.
- Line Item Operations: Add, update, or remove items from the cart.
- Pricing Operations: Execute and manage pricing calculations.
- Attribute Management: Handle product or line item attributes.
- Promotion Handling: Apply and manage cart-level and item-level promotions.
- External Pricing Integration: Integrate with external systems for pricing data.

## Implementation Basics

In Standard Cart APIs, the CpqCartDocument instance is passed through the input map.

```
global with sharing class CustomCPQHook implements VlocityOpenInterface {
    global Boolean invokeMethod(String methodName, Map<String, Object> input,
                              Map<String, Object> output, Map<String, Object> options) {
        CpqCartDocument cartDoc = null;
        try {
            // Get cart document from input
            cartDoc = (CpqCartDocument)input.get('cartDocument');

            // Your implementation using the available methods

            return true;
        } catch(Exception e) {
            System.debug('Error: ' + e.getMessage());
            return false;
        }
    }
}
```

### Initialization Methods

```
// Method 1: Initialize from JSON string (for tests)
vlocity_cmt.CpqCartDocument cart = vlocity_cmt.CpqCartDocument.initializeCartFromString(cartJson);

// Method 2: Get from input map (in hooks)
vlocity_cmt.CpqCartDocument cart = (vlocity_cmt.CpqCartDocument)input.get('cartDocument');
```

## Cart Field Operations

This section provides examples of working with Cart fields, including performing updates on individual fields as well as handling multiple field changes in a single operation.

### Single Field Operations

```
// Get a single field
Map<String, Object> output = cart.call('getCartField',
    new Map<String, Object>{
        'field' => 'vlocity_cmt__EffectiveOneTimeTotal__c'
    }
);
Decimal total = (Decimal)output.get('result');

// Set a single field
cartDoc.call('setCartField',
    new Map<String, Object>{
        'field' => 'vlocity_cmt__EffectiveOneTimeCostTotal__c',
        'value' => 100.00
    }
);
```

**note:** The `setCartField` can only update total-related fields associated with Usage Pricing or the Cost and Margin feature fields such as:

- vlocity_cmt\_\_EffectiveOneTimeCostTotal\_\_c
- vlocity_cmt\_\_EffectiveRecurringCostTotal\_\_c
- vlocity_cmt\_\_RecurringMarginTotal\_\_c
- vlocity_cmt\_\_EffectiveUsageCostTotal\_\_c
- vlocity_cmt\_\_OneTimeMarginTotal\_\_c
- vlocity_cmt\_\_OrderMarginTotal\_\_c
- vlocity_cmt\_\_UsageMarginTotal\_\_c

### Multiple Field Operations

```
// Get multiple fields
Set<String> fields = new Set<String>{
    'vlocity_cmt__EffectiveOneTimeTotal__c',
    'vlocity_cmt__EffectiveRecurringTotal__c'
};
Map<String, Object> fieldsOutput = cart.call('getCartFields',
    new Map<String, Object>{
        'fields' => fields
    }
);
Map<String, Object> fieldValues = (Map<String, Object>)fieldsOutput.get('result');
```

## Line Item Operations

This section provides examples of managing cart line items, from retrieving all items in the cart to getting and setting multiple fields on an individual line item.

### Get All Cart Line Items

```
// Get all item IDs in the cart
Map<String, Object> output = cart.call('getItemIds', null);
Set<String> itemIds = (Set<String>)output.get('result');

// Get all items
Map<String, Object> itemsOutput = cartDoc.call('getAllItems',
    new Map<String, Object>{
        'hierarchyLevel' => -1  // optional: -1 full hierachy
    }
);
 Map<String, vlocity_cmt.CpqCartDocumentItem> allItemsMap = (Map<String, vlocity_cmt.CpqCartDocumentItem>) itemsOutput.get('result');

// Root items
Map<String, Object> rootItems = cart.call('getAllItems',
    new Map<String, Object>{
        'hierarchyLevel' => 1  // Only root items
    }
);

// Get specific item from AssetReferenceId
vlocity_cmt.CpqCartDocumentItem lineItem = allItemsMap.get('36ad500b-b3eb-bdf3-12f7-7703efcfdcab');
```

### Get/Set Single Fields on a Cart Line Item

```
// Get single field on a line item
Map<String, Object> itemField = lineItem.call('getItemField',
    new Map<String, Object>{
        'field' => new Set<String>{
            'vlocity_cmt__OneTimeCharge__c'
        }
    }
);

// Set a single field on a line item
Map<String, Object> output = lineItem.call('setItemField',
    new Map<String, Object>{
        'field' => 'vlocity_cmt__OneTimeCharge__c',
        'value' => 100.00
    }
);
```

**note:** Do not use `setItemField` to update attribute values, including `vlocity_cmt__AttributeSelectedValues__c`. Product configuration procedure (PCP) rules that run after a custom hook do not pick up values set this way. Use [`setItemAttributes`](#update-attribute-values) instead. For when PCP runs relative to validation and pricing, see [PCP Execution Order](https://developer.salesforce.com/docs/industries/cme/guide/comms-migration-consideration-cart.md#product-configuration-procedure-pcp-execution-order).

### Get/Set Multiple Fields on a Cart Line Item

```
// Get multiple fields on a line item
Map<String, Object> itemOutput = lineItem.call('getItemFields',
    new Map<String, Object>{
        'fields' => new Set<String>{
            'vlocity_cmt__OneTimeCharge__c',
            'vlocity_cmt__RecurringCharge__c'
        }
    }
);


// Set multiple fields on a line item
Map<String, Object> output = lineItem.call('setItemFields',
    new Map<String, Object>{
        'fieldValueMap' => new Map<String, Object>{
            'vlocity_cmt__OneTimeCharge__c' => 100.00,
            'vlocity_cmt__RecurringCharge__c' => 50.00,
            'vlocity_cmt__LineNumber__c' => '0001'
        }
    }
);
```

### Get Child Item

```
// Get child item IDs for a line item
Map<String, Object> output = lineItem.call('getChildItemIds', null);
Set<String> childItemIds = (Set<String>)output.get('result');


// Get child items of a parent
Map<String, Object> childOutput = cartDoc.call('getChildItems',
    new Map<String, Object>{
        'vlocity_cmt__AssetReferenceId__c' => parentItemId
    }
);
Map<String, vlocity_cmt.CpqCartDocumentItem> childItems = (Map<String, vlocity_cmt.CpqCartDocumentItem>)childOutput.get('result');
```

## Promotion Operation

```
// Get all active promotion codes in the cart
Map<String, Object> output = cart.call('getPromoCodes', null);
Set<String> promoCodes = (Set<String>)output.get('result');
```

## Cart Level Pricing Operations

This section provides examples of cart-level pricing operations, including how to apply or clear externally provided prices and how to retrieve pricing variable maps for further processing.

### Set External Price

```
// Set external price for items in the cart
Map<String, Object> priceArgs = new Map<String, Object>{
    // Item pricing information for multiple items
    'itemFieldsInfo' => new Map<String, Object>{
        // First item
        '58f1a32b-a0f9-4455-9e53-dcd4dd839bb0' => new Map<String, Object>{. //Asset Reference Id for Item
            'vlocity_cmt__OneTimeCharge__c' => new Map<String, Object>{
                'value' => 100,
                'detail' => 'Priced from AttributePricingProcedure',
                'source' => 'ABP',
                'code' => 'OT_STD_PRC'
            },
            'vlocity_cmt__RecurringCharge__c' => new Map<String, Object>{
                'value' => 50,
                'detail' => 'Priced from AttributePricingProcedure',
                'source' => 'ABP',
                'code' => 'REC_MNTH_STD_PRC'
            }
        },
        // Second item
        '57d29a96-59c0-49b9-b4f8-a61f5d51a7ef' => new Map<String, Object>{
            'vlocity_cmt__OneTimeCharge__c' => new Map<String, Object>{
                'value' => 70,
                'detail' => 'Priced from AttributePricingProcedure',
                'source' => 'ABP',
                'code' => 'OT_STD_PRC'
            },
            'vlocity_cmt__RecurringCharge__c' => new Map<String, Object>{
                'value' => 80,
                'detail' => 'Priced from AttributePricingProcedure',
                'source' => 'ABP',
                'code' => 'REC_MNTH_STD_PRC'
            }
        }
    },
    // Time plan policies for the items
    'timePlanPolicyList' => new List<Map<String, Object>>{
        new Map<String, Object>{
            'ID' => '57d29a96-59c0-49b9-b4f8-a61f5d51a7ef',
            'TimePolicyName' => 'Purchase Date To End Of Plan Duration',
            'TimePlanName' => '12 Months Time Plan'
        },
        new Map<String, Object>{
            'ID' => '58f1a32b-a0f9-4455-9e53-dcd4dd839bb0',
            'TimePolicyName' => 'Purchase Date To End Of Plan Duration',
            'TimePlanName' => '6 Months Time Plan'
        }
    }
};

// Call setExternalPrice
Map<String, Object> output = cart.call('setExternalPrice', priceArgs);
```

### Clear External Price

```
// Clear all external pricing in the cart
Map<String, Object> output = cart.call('clearExternalPrice', null);
```

### Get Pricing Variable Maps

```
// Get pricing variable information
Map<String, Object> output = cart.call('getPricingVariableMaps', null);
Map<String, Object> pricingVars = (Map<String, Object>)output.get('result');
```

This is the Standard Cart equivalent of the classic method used to retrieve the pricing variable map.

```
vlocity_cmt.PricingPlanService.getFromPricingContext('PricingVariableDefinitionsMap');
```

## Attribute Operations

This section provides examples of how to work with attributes, including retrieving attribute definitions, updating attribute values, and managing referred attributes within the cart or its line items.

### Retrieve Attributes

```
// Get all attributes for a line item
Map<String, Object> categoryToAttrCodeValueMap = (Map<String, Object>) lineItem.call('getItemAttributes', null).get('result');

// Get attributes for a specific category (e.g., 'MLS')
Map<String, Object> attrCodeValueMap = (Map<String, Object>) categoryToAttrCodeValueMap.get('MLS');

// Get value of specific attribute (e.g., 'CodeMLS')
Double attributeValue = (Double) attrCodeValueMap.get('CodeMLS');
```

### Update Attribute Values

```
// Modify attribute value
attrCodeValueMap.put('CodeMLS', newValue);

// Update attributes on the line item
Map<String, Object> output = lineItem.call('setItemAttributes',
    new Map<String, Object>{
        'attributeCodeToValueMap' => categoryToAttrCodeValueMap
    }
);
```

### Get Referred Attributes

```
// Get referred attributes for a line item
Map<String, Object> output = lineItem.call('GET_ITEM_REFERRED_ATTRIBUTES', null);
Map<String, Object> referredAttributes = (Map<String, Object>)output.get('result');
```

**important:** - The cartDocument object is not accessible in the pre- or post-hooks of cpqAppHandler.
- For migrated Standard Cart APIs, custom logic—such as validations or pricing—should rely on cartDocument rather than a list of line-item sObjects.
- Because not all APIs have migrated to the Standard Cart framework, custom implementations must accommodate both Classic and Standard Cart flows and switch dynamically based on context. See [Known Limitations](https://developer.salesforce.com/docs/industries/cme/guide/standard-cart-known-limitations.md).
- Setting custom fields to null using `setItemFields()` causes the update to fail. Use `setItemField()` instead when assigning a null value.
- Do not use `setItemField` to set attribute values such as `vlocity_cmt__AttributeSelectedValues__c`. Use `setItemAttributes` so PCP rules pick up the new values. See [Update Attribute Values](#update-attribute-values) and [PCP Execution Order](https://developer.salesforce.com/docs/industries/cme/guide/comms-migration-consideration-cart.md#product-configuration-procedure-pcp-execution-order).
- In Standard Cart APIs, the CpqCartDocument contains only the bundles and line items affected by the current operation. As a result:
  - Methods like getItemIds() or getAllItems() return only the impacted items, not the entire cart.
  - Products or bundles not affected by the current transaction are excluded from the cart document.
- In Standard Cart APIs, cart data remains in-memory as a CpqCartDocument and is not persisted until the pricing step is completed. All cart objects stay in memory throughout the operation, and persistence occurs only after pricing has finished.
- During Add/Update/Delete item API calls, not all cart line items are loaded into the cart document—only the item being processed is included. The GetCartsItems API is the only call that returns all line items in the cart document.
  If access to all cart line items is required during Add/Update/Delete operations, customers must explicitly query and retrieve the necessary records within their custom pricing step.
