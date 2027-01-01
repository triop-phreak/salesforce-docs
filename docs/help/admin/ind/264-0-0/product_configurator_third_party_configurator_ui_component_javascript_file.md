---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9c2896bd757cab7ff3965da13b7bb527fa4e001a6263914651de5a9f2b92466a
title: Third-Party Configurator UI Component JavaScript File
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_configurator_third_party_configurator_ui_component_javascript_file.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_configurator_third_party_configurator_ui_component_javascript_file.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 99edf4d773fc44702c20e6fd9c5b4d774fdc297f8031f96252ea644bf3e10152
description: Every component has a JavaScript file. For the third-party configurator UI component, this file contains all the logic for sending and receiving data and interacting with the configurator.
products:
  - Revenue Cloud
release: "264"
---
# Third-Party Configurator UI Component JavaScript File

Every component has a JavaScript file. For the third-party configurator UI component, this file contains all the logic for sending and receiving data and interacting with the configurator.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a></td></tr></tbody></table>

This JavaScript example uses Lightning Message Service events to send and receive data.

```
import {api, LightningElement} from 'lwc';

import {MessageContext, publish} from 'lightning/messageService';

import CONFIGR_CHANNEL from "@salesforce/messageChannel/lightning__productConfigurator_notification";

const LMS_EVENTS = Object.freeze({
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
    CUSTOM_PRODUCT_NAME: "CustomProductName"
});

export default class MyComponent extends LightningElement {
    
    @api transactionId;
    @api transactionLineId;
    @api currentTransactionLineId;
    @api parentName;
    @api origin;
    @api messages;
    @api header;
    @api optionGroups;
    @api summary;
    @api navigationRoute;
    @api searchInfo;
    @api currencyCode;
    @api transactionRecord;
    @api headerTitle;
    @api isDesignTime;
    // ... do @api annotations for each of the input properties you want from
    // Data Manager
    
    subscription = null; // Stores the subscription to the message service
    
    // Lifecycle hook that subscribes to the message channel when the component is initialized
    connectedCallback() {
       this.subscribeToMessageChannel();
    }

    // Subscribes to the Lightning Message Service channel to receive message
    subscribeToMessageChannel() {
       if (!this.subscription) {
           this.subscription = subscribe(
               this.messageContext,
               CONFIGR_CHANNEL,
               (message) => this.handleMessage(message)
           );
       }
    }
    
    handleMessage(message) {}
    
    // Send the message to LMS
    sendMessageToDataManager() {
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

        publish(MessageContext, CONFIGR_CHANNEL, bulkMessagePayload);
    }
}

```

- **[Lightning Message Service for Third-Party Configurator UI Components](https://help.salesforce.com/s/articleView?id=ind.product_configurator_third_party_configurator_ui_component_lightning_message_service.htm&release=264.0.0&type=5)**  
    Use Lightning Message Service (LMS) events to enable a third-party component to communicate with the Data Manager component in the product configurator flow. Add LMS events to the JavaScript file for the component to send and receive data.

#### See Also

- [Create a Third-Party Configurator UI Component](https://help.salesforce.com/s/articleView?id=ind.product_configurator_third_party_configurator_ui_component_create.htm&release=264.0.0&type=5 "Create a Lighting web component (LWC) to use as a custom third-party configurator UI component and add the custom component to the product configuration flow.")