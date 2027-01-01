---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2e6f8aeddb2d528480339d843a6e701ec1a2bcda075571f4b7054c77f9f2e7d1
title: Lightning Message Service for Third-Party Configurator UI Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_configurator_third_party_configurator_ui_component_lightning_message_service.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_configurator_third_party_configurator_ui_component_lightning_message_service.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e9eeb40d88cca07e16fb5c24b91690f9bafb2476ab9dca9373fe08925547ab31
description: Use Lightning Message Service (LMS) events to enable a third-party component to communicate with the Data Manager component in the product configurator flow. Add LMS events to the JavaScript file for the component to send and receive data.
products:
  - Revenue Cloud
release: "264"
---
# Lightning Message Service for Third-Party Configurator UI Components

Use Lightning Message Service (LMS) events to enable a third-party component to communicate with the Data Manager component in the product configurator flow. Add LMS events to the JavaScript file for the component to send and receive data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a></td></tr></tbody></table>

This example shows available LMS events.

```
export const LMS_EVENTS = Object.freeze({
    VALUE_CHANGE: "valueChanged",
    NAVIGATE: "navigate",
    CLOSE_PREVIEW: "closePreview",
    TOGGLE_INSTANT_PRICING: "toggleInstantPricing",
    TOGGLE_RULES_VALIDATION: "toggleRulesValidation",
    TOGGLE_COMPACT_LAYOUT: "toggleCompactLayout",
    UPDATE_PRICES: "updatePrices",
    VALIDATE_PRODUCT: "validateProduct",
    CLONE_ITEMS: "cloneItems",
});
```

You can use LMS events to update a specific set of supported fields on a sales transaction item, including selection, quantity, attribute, pricing, and promotion fields. Each field must be [set up as editable](https://help.salesforce.com/s/articleView?id=platform.checking_field_accessibility_for_a_particular_field.htm&language=en_US). An LMS event can't update a read-only field or a field outside the supported set.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note To update a field that isn't in the supported set, use a flow, formula field, or trigger as a workaround.

To update a field, pass in the attribute name of the field and the new value, as shown here.

```
{
key: ["0QLxx0000004jGGGAY"],
field: "SalesTrxnItemDescription"
value: "Updated description"
}
```

This example shows the supported modifiable fields.

```
export const STATE_FIELDS = Object.freeze({
    IS_SELECTED: "isSelected",
    QUANTITY: "Quantity",
    ATTRIBUTE_FIELD: "AttributeField",
    PRODUCT_SELLING_MODEL: "ProductSellingModel",
    PRICING_TERM_UNIT: "PricingTermUnit",
    SUBSCRIPTION_TERM: "SubscriptionTerm",
    SELLING_MODEL_TYPE: "SellingModelType",
    PRICE_BOOK_ENTRY: "PricebookEntry",
    IS_DELETED: "Deleted",
    UNIT_PRICE: "UnitPrice",
    CUSTOM_PRODUCT_NAME: "CustomProductName",
    ADDED_NODES: "<TBD>",
    PROMOTION_ADD: "<TBD>",
    PROMOTION_REMOVE: "<TBD>",
    CONTEXT_FIELDS: "<TBD>",
});
```

This example shows the payload for the `valueChanged` event.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note For custom fields, use this payload format in place of the standard format:

```
{
action: LMS_EVENTS.VALUE_CHANGE,
data: [
{
key: ["<id>"],
values: [
{
field: <field api name>,
value: <value>,
}
]
}
]
}
```

```
const bulkMessagePayload = {
    action: LMS_EVENTS.VALUE_CHANGE,
    data: [
        // Change 1: update the root product's quantity field
        {
            key: ["0QLxx0000004jGGGAY"],
            field: STATE_FIELDS.QUANTITY,
            value: 100
        },
        // Change 2: update the root product's attribute
        {
            key: ["0QLxx0000004jGGGAY"],
            field: STATE_FIELDS.ATTRIBUTE_FIELD,
            attributeId: "0tjxx0000000001AAA",
            value: "New Value"
        },
        // Change 3: update another one of root product's attributes
        {
            key: ["0QLxx0000004jGGGAY"],
            field: STATE_FIELDS.ATTRIBUTE_FIELD,
            attributeId: "0tjxx0000000001AAB",
            value: "0xxxx0000000001AAB"
        },
        // Change 4: create a picklist attribute that does not exist (non-defaulted picklist)
        {
            key: ["0QLxx0000004jGGGAY"],
            field: STATE_FIELDS.ATTRIBUTE_FIELD,
            attributeId: "0tjxx0000000001AAC",
            value: "0xxxx0000000001AAB"
        },
        // Change 5: select a static child product
        {
            key: ["0QLxx0000004jGGGAY"],
            productRelatedComponentId: '0dSxx00000000XtEAI', // the static child PRC to select
            field: STATE_FIELDS.IS_SELECTED,
            value: true
        },
        // Change 6: select a dynamic option with a child option below it
        {
            field: STATE_FIELDS.IS_SELECTED,
            selectedDynamicOptions: dynamicOptionsForInputPayload,
            productRelatedComponent: prcForInputPayload
        },
        // Change 7: change the PSM for the root product from onetime to termed
        {
            key: ["0QLxx0000004jGGGAY"],
            field: STATE_FIELDS.PRODUCT_SELLING_MODEL,
            value: {
                psmId: "0jPxx00000002JZEAX",
                pbeId: "01uxx000000A0tKAAX"
            }
        },
        // Change 8: deselect a child static option
        {
            key: ["0QLxx0000004jGGGAY", '0QLxx0000004jGHGAY'],
            field: STATE_FIELDS.IS_SELECTED,
            value: false
        }
    ]
};

publish(MessageContext, MessageChannel, bulkMessagePayload);
```