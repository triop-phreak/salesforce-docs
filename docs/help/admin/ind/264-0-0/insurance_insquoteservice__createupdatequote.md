---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5ad4752c2c13e884d6e25f9bf055c30ea0ee727071ce42bca5f81e21235f42de
title: InsQuoteService:createUpdateQuote
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insquoteservice__createupdatequote.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insquoteservice__createupdatequote.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 00a0c663491663a6710d9c2c630ba3e59585a7fda0c37b84e1172d3b61537c28
description: Use this service to create a quote for new business, update an existing quote with new information, or create an endorsement quote. For updates, the quoteId of the quote to be updated must be included in the remote options.
products:
  - Insurance
release: "264"
---
# InsQuoteService:createUpdateQuote

Use this service to create a quote for new business, update an existing quote with new information, or create an endorsement quote. For updates, the `quoteId` of the quote to be updated must be included in the remote options.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

Before this service runs, the system runs a guest user check.

This service can be used by guest users. A guest user who's running an OmniScript, Integration Procedure, or UI task will be able to continue; this service will run. However, the `quoteId` and `opportunityId` are encrypted in these cases, so guest users cannot see these Ids.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_important.png)

Important

Use the InsQuoteService:createUpdateQuote service to update the Quote and Quote Line Items, instead of using the Omnistudio Data Mapper.

Class: `InsQuoteService`

Method: `createUpdateQuote`

## How It Works

1. The service searches the input JSON for the `inputKey`. The `inputKey` node contains the information that the service needs to create or update a quote. The information this service requires includes:
    
    - `opportunityId`
    - `endDate` (optional)
    - `effectiveDate`
    - `productConfigurationDetail` records
    - `instanceKey`
        
        Required in order to identify multiple instance of the same spec
    - `insuredItems` node
        
        Inside this node, the service expects a list of insured item specs and insured party specs, using each spec's `productCode` as a key.
    - `Term__c`
        
        Use to update the Term\_\_c field of the Quote.
2. Uses the information from the input JSON to create the quote.
3. Returns a quote Id in the output JSON.
4. Creates a Quote object that includes these line items:
    
    1. Uses the root products defined in `productConfigurationDetail` to create or update the root quote line items.
    2. When updating an existing quote, records in the `productConfigurationDetail` that are not yet in the quote will be added, and those already in the quote will be updated.
    3. Uses insured item specs, insured party specs, and coverage specs as quote line items: `ParentItemId__c = rootItem.Id`.
    4. The primary insured item's quote line item and child insured party quote lines have a many:many relationship. These relationships are stored in the Quote Item Relationship object. If an insured item quote line has relationships to multiple insured party quote lines, the `PrimaryChildLineitemId__c` field is used to determine which of those relationships is the primary one.
        
        For example, both Joan Smith and John Smith are drivers of Lexus 250; Joan Smith is set as the Primary driver. The Lexus 250 quote line item has `PrimaryChildLineItemId__c` pointing to Joan Smith's quote line item. All quote line items' `ParentItemId2__c` point to `rootItem.Id.` Child coverages' `SubParentItemId__c` point to the primary insured item. The insured item quote line item and insured party quote line item `ItemName__c` fields are stored with this item's `instanceKey`.
    5. The primary insured item's quote line item includes the price.
5. For new quotes, if `createOpportunity` is `true` and no `opportunityId` is provided, creates an Opportunity record using the `OpportunityDetails` JSON node from the `inputKey`.
6. If `calculateCommission` is `true`, calls `InsCommissionService.processQuoteCommission`, which prepares the input for the `InsCommissionService.calculate` service. After the calculate service processes the input, it stores the calculated commission value in `Quote.CommissionAmount__c`.

All users that call InsQuoteService:createUpdateQuote must have the Read permission for all fields in the Quote Detail field set if the field set is added to the Quote Line Item object.

If the Quote Detail field set isn't added to the Quote Line Item object all fields, including custom fields, are readable for users.

## Surcharges

Here's how this service works with surcharges (taxes and fees):

- If the `taxesAndFees` field is specified on a JSON record, a corresponding `QuotePricingAdjustment__c` record persists for each item in the `taxesAndFees` list.
- If the `taxAmount` field is specified on a JSON record, the `TaxAmount__c` field is set to the value of the `taxAmount` field on the created `QuoteLineItem`.
- If the `feeAmount` field is specified on a JSON record, the `FeeAmount__c` field is set to the value of the `feeAmount` field on the created `QuoteLineItem`.

## Adding Additional Fields to Quote Line Items

If you need additional fields written to the Quote Line Item by this service, you'll need to call the InsProductJSONService:trimOffAttributeCategory service first.

The flow to make this work in an OmniScript or integration procedure is:

1. Product configuration steps
2. InsProductJSONService:trimOffAttributeCategory service call with selectedValueAsObject set to true
3. DataRaptor transform that can include mapping between attributes and your additional fields in the Quote Line Item object
4. InsQuoteService:createUpdateQuote service call

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d250849e413">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d250849e419">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d250849e413 ">
              <p style="margin-bottom:0;">
                <code>createInsuredItemsRelationships</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d250849e419 ">
              <p><code>true</code> or <code>false</code> </p>
              <p>If this option is set to <code>true</code>, you can specify a list of <code>instanceKey</code> &gt; <code>parentInstanceKey</code> relationships between insured items.</p>
              <p style="margin-bottom:0;">This option supports parent &gt; child and parent &gt; child &gt; grandchild insured item relationships.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d250849e413 ">
              <p style="margin-bottom:0;">
                <code>inputKey</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d250849e419 ">
              <p>Required.</p>
              <p>A JSON key that this service pulls necessary information from, in order to create or update a quote.</p>
              <p>Do not use % to surround the value of this key. This key represents a JSON node, not a variable.</p>
              <p>Because this key represents a JSON node and not a path, do not use parent:childnode:childnode path notation.</p>
              <p style="margin-bottom:0;">To get to the right data path, enter it into the <strong class="uicontrol">Send JSON Path</strong> field in the <strong class="uicontrol">Send/Response Transformation</strong> section when you add this key/value pair to an OmniScript step.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d250849e413 ">
              <p style="margin-bottom:0;">
                <code>insertInstance</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d250849e419 ">
              <p><code>true</code> or <code>false</code> </p>
              <p>When set to <code>true</code>, the service inserts additional quote line items to an existing quote. It does not update the quote header, root line item, or any parent quote line item.</p>
              <p style="margin-bottom:0;">Use this option to create large multi-instance quote through multiple server calls, where the new set of quote line items of the instances are inserted to the existing quote in each call.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d250849e413 ">
              <p style="margin-bottom:0;">
                <code>quoteId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d250849e419 ">
              <p>Optional.</p>
              <p style="margin-bottom:0;">The Id of an existing quote that this service updates, based on new or updated information. Used when the service needs to update an existing quote.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d250849e413 ">
              <p style="margin-bottom:0;">
                <code>isMultiRoot</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d250849e419 ">
              <p>Optional.</p>
              <p>A Boolean flag to indicate if the quote is a multiroot
                quote.</p>
              <p style="margin-bottom:0;">Default is <code>false</code>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d250849e413 ">
              <p style="margin-bottom:0;">
                <code>minimizeQliQuerySize</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d250849e419 ">
              <p><code>true</code> or <code>false</code> </p>
              <p style="margin-bottom:0;">When set to <code>true</code>, the service queries only the affected quote line items. Specifically, those quote line items that reference the product in the input product JSON node or in the insured items JSON node.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d250849e413 ">
              <p style="margin-bottom:0;">
                <code>populateCalcResults</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d250849e419 ">
              <p><code>true</code> or <code>false</code> </p>
              <p style="margin-bottom:0;">When set to <code>false</code>, the service does not populate both the <code>rootItem.CalculatedPriceJSON_c</code> field and the <code>Quote.CalculatedPriceJSON_c</code> field.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d250849e413 ">
              <p style="margin-bottom:0;">
                <code>pricebook</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d250849e419 ">
              <p>Required.</p>
              <p>The name of the pricebook associated with the product spec.</p>
              <p style="margin-bottom:0;">Salesforce requires that the products used in quote line items have a pricebook entry.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d250849e413 ">
              <p style="margin-bottom:0;">
                <code>recalculateTaxesAndFees</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d250849e419 ">
              <p><code>true</code> or <code>false</code> </p>
              <p>When set to <code>true</code>, the service recalculates taxes and fees.</p>
              <p>When set to <code>false</code>, the service doesn't recalculate taxes and fees.</p>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png" alt="Note"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span>
                    <p>If you set this option to false, you also need to add a line to the <code>ins-coverage-quote-runtime-container</code> UI template.</p>
                    <p>In <code>ins-coverage-quote-runtime-container.js</code>, on line 115 enter <code>: optionsMap.recalculateTaxesAndFees = false</code> </p>
                  </div>
                </div>
              </div>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d250849e413 ">
              <p style="margin-bottom:0;">
                <code>createOpportunity</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d250849e419 ">
              <p id="insurance_insquoteservice__createupdatequote__uuid-85f96b58-f044-6adb-ea49-d92adf9813e0_para-idm3303246875007990"><a name="insurance_insquoteservice__createupdatequote__uuid-85f96b58-f044-6adb-ea49-d92adf9813e0_para-idm3303246875007990"><!-- --></a><code>true</code> or <code>false</code> </p>
              <p style="margin-bottom:0;">When set to <code>true</code>, if no <code>opportunityId</code> is provided, the service creates a new Opportunity record using the <code>OpportunityDetails</code> JSON node from the <code>inputKey</code>. This node maps to fields on the opportunity <code>sObject</code>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d250849e413 ">
              <p style="margin-bottom:0;">
                <code>returnQuote</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d250849e419 ">
              <p id="insurance_insquoteservice__createupdatequote__uuid-85f96b58-f044-6adb-ea49-d92adf9813e0_para-idm3303246875833582"><a name="insurance_insquoteservice__createupdatequote__uuid-85f96b58-f044-6adb-ea49-d92adf9813e0_para-idm3303246875833582"><!-- --></a><code>true</code> or <code>false</code> </p>
              <p style="margin-bottom:0;">When set to <code>true</code>, the service's output includes quote details in the <code>quoteDetail</code> JSON node.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d250849e413 ">
              <p style="margin-bottom:0;">
                <code>calculateCommission</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d250849e419 ">
              <p><code>true</code> or <code>false</code> </p>
              <p>When set to <code>true</code>, the service calculates commissions for the root items and saves the total amount to&nbsp;<code>Quote.CommissionAmount</code>.</p>
              <p>When set to <code>false</code> (the default), the service doesn't calculate commissions.</p>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png" alt="Note"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span>
                    <p>If you set this option to true, you also need to input at least one of the producer or production code values: <code>primaryProducerId</code> , <code>productionCodeId</code>, or <code>productionCodeName</code>.</p>
                  </div>
                </div>
              </div>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d250849e413 ">
              <p style="margin-bottom:0;">
                <code>primaryProducerId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d250849e419 ">
              <p>Optional.</p>
              <p style="margin-bottom:0;">The processing producer ID, that is, the producer used to retrieve the <code>commissionScheduleId</code> and calculate the commission amount.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d250849e413 ">
              <p style="margin-bottom:0;">
                <code>productionCodeId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d250849e419 ">
              <p>Optional.</p>
              <p style="margin-bottom:0;">The production code ID.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d250849e413 ">
              <p style="margin-bottom:0;">
                <code>productionCodeName</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d250849e419 ">
              <p>Optional.</p>
              <p>The production code name passed to the InsCommissionService.calculate service.</p>
              <p style="margin-bottom:0;">If&nbsp;you do not input <code>productionCodeId</code>, the service uses <code>productionCodeName</code> to look up the&nbsp;<code>productionCodeId</code>. If you input both values but they don't match,&nbsp;<code>productionCodeId</code>&nbsp;takes precedence.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d250849e413 ">
              <code>runEligibilityRequiredDefaultSelectedRules</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d250849e419 ">
              <p>Optional.</p>
              <p>Default values is <code>true</code>.</p>
              <p style="margin-bottom:0;">Determines whether Eligibility and Default Selected rules are run.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d250849e413 ">
              <code>runRelationshipRules</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d250849e419 ">
              <p>Optional.</p>
              <p>Default values is <code>true</code>.</p>
              <p style="margin-bottom:0;">Determines whether Relationship rules are run.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d250849e413 ">
              <code>runSelectedValivationRules</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d250849e419 ">
              <p>Optional.</p>
              <p>Default values is <code>true</code>.</p>
              <p style="margin-bottom:0;">Determines whether Select Validation rules are run.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

This service looks for the value of the `inputKey`. Go to the API tab on the product spec to find the input JSON you need for this service.

For this example, `inputKey` = `quotePolicyJSON`.

`"quotepolicyJson": {   "productConfigurationDetail": {     "records": [{           "rootProductId": "01t1I000002fuBoQAI",           "rootProductCode": "AUTOROOT",           "timestamp": 1534288040769,           "hasInstanceKeys": true,           "childProductsCount": 4,           "instanceKeyChildren": 2,           "pathFromChild": "[0]",           "pathFromRoot": "[0]",           "attributeCategories": {             "records": [{                 "productAttributes": {                   "records": [{                       "parentProductId": "01t1I000002fuBoQAI",                       "parentProductCode": "AUTOROOT",                       "pathFromChild": "attributeCategories.records[0].productAttributes.records[0]",                       "pathFromRoot": "attributeCategories.records[0].productAttributes.records[0]",                       "userValues": "test",                       "values": [{                         "disabled": false,                         "readonly": false                       }]                       "totalSize": 1                     },                     "id": "a1V1I0000007xJSUAY",                     "Name": "Alan Health Attributes",                     "Code__c": "AHA",                     "displaySequence": 5                   }                 ],                 "totalSize": 1               },               "childProducts": {                 "records": [{                     "rootProductId": "a2f1I000000BI6JQAW",                     "rootProductCode": "stolenProperty",                     "customizeSectionsOpen": null,                     "numberAttributes": 1,                     "numberCategories": 1,                     "originalIndex": 0,                     "parentProductName": "Auto Root",                     "pathFromRoot": "[0].childProducts.records[0]",                     "attributeCategories": {                       "records": [{                         "productAttributes": {                           "records": [{                             "parentProductId": "a2f1I000000BI6JQAW",                             "parentProductCode": "stolenProperty",                             "originalAttributeIndex": 0,                             "originalCategoryIndex": 0,                             "originalProductIndex": 0,                             "pathFromChild": "attributeCategories.records[0].productAttributes.records[0]",                             "pathFromRoot": "childProducts.records[0].attributeCategories.records[0].productAttributes.records[0]",                             "userValues": false,                             "values": [...]                               ...                           }]                           "totalSize": 1                         },                         "id": "a1V1I0000007xJSUAY",                         "Name": "Alan Health Attributes",                         "Code__c": "AHA",                         "displaySequence": 5                       }],                       "totalSize": 1                     },                     "childProducts": {                       ...                     }                     "Price": 80,                     "productId": "01t1I000002fuBoQAI",                     "Term__c": "Semi-Annual",                     "PricingFormula__c": "SUM(AutoPremium__autoPremium + rentalTotal + medicalTotal + roadsideTotal + dedWaiverTotal + uninsuredMotoristPDTotal + uninsuredMotoristBITotal)",                     "IsConfigurable__c": true,                     "RecordTypeName__c": "Product",                     "IsRecommended__c": false,                     "ProductCode": "AUTOROOT",                     "Name": "Auto Root",                     "Id": "01t1I000002fuBoQAI",                     "RawPriceData": [{                         "aggregationResults": {},                         "calculationResults": [{                             "ID": "0",                             "comprehensiveTotal": 500,                             "rentalTotal": 40,                             "medicalTotal": 10,                             "roadsideTotal": 10,                             "dedWaiverTotal": 10,                             "uninsuredMotoristPDTotal": 0,                             "uninsuredMotoristBITotal": 100,                             "AUTO.instanceKey": "2015 Lexus LX250",                             "DRIVER.FN": "Joan",                             "DRIVER.LN": "Smith"                           },                           "ID": "1",                           "comprehensiveTotal": 500,                           "rentalTotal": 40,                           "medicalTotal": 10,                           "roadsideTotal": 10,                           "dedWaiverTotal": 10,                           "uninsuredMotoristPDTotal": 0,                           "uninsuredMotoristBITotal": 100,                           "AUTO.instanceKey": "2015 Lexus LX250",                           "DRIVER.FN": "John",                           "DRIVER.LN": "Smith"                         },                         ...                       ]                     },                     {                       "aggregationResults": {},                       "calculationResults": [{                           "ID": "4",                           "comprehensiveTotal": 500,                           "rentalTotal": 40,                           "medicalTotal": 10,                           "roadsideTotal": 10,                           "dedWaiverTotal": 10,                           "uninsuredMotoristPDTotal": 0,                           "uninsuredMotoristBITotal": 100,                           "AUTO.instanceKey": "2006 Honda Odyssey",                           "DRIVER.FN": "Joan",                           "DRIVER.LN": "Smith"                         },                         {                           "ID": "5",                           "comprehensiveTotal": 500,                           "rentalTotal": 40,                           "medicalTotal": 10,                           "roadsideTotal": 10,                           "dedWaiverTotal": 10,                           "uninsuredMotoristPDTotal": 0,                           "uninsuredMotoristBITotal": 100,                           "AUTO.instanceKey": "2006 Honda Odyssey",                           "DRIVER.FN": "John",                           "DRIVER.LN": "Smith"                         },                         ...                       ]                     }                   ],                   "CalculatedPriceData": {                     "2006 Honda Odyssey": {                       "ID": "4",                       "comprehensiveTotal": 500,                       "rentalTotal": 40,                       "medicalTotal": 10,                       "roadsideTotal": 10,                       "dedWaiverTotal": 10,                       "uninsuredMotoristPDTotal": 0,                       "uninsuredMotoristBITotal": 100,                       "AUTO.instanceKey": "2006 Honda Odyssey",                       "DRIVER.FN": "Joan",                       "DRIVER.LN": "Smith"                     },                     "2015 Lexus LX250": {                       "ID": "0",                       "comprehensiveTotal": 500,                       "rentalTotal": 40,                       "medicalTotal": 10,                       "roadsideTotal": 10,                       "dedWaiverTotal": 10,                       "uninsuredMotoristPDTotal": 0,                       "uninsuredMotoristBITotal": 100,                       "AUTO.instanceKey": "2015 Lexus LX250",                       "DRIVER.FN": "Joan",                       "DRIVER.LN": "Smith"                     }                   },                   "displaySequence": -1                 }               ]             },             "insuredItems": {               "DRIVER": [{                   "isPrimary": false,                   "instanceKey": "Joan Smith",                   "LN": "Smith",                   "AGE": 20,                   "FN": "Joan",                   "GENDER": "Female",                   "FirstName": "Joan",                   "LastName": "Smith",                   "partyId": "a0q1I000001emNeQAI"                 },                 {                   "isPrimary": false,                   "instanceKey": "John Smith",                   "LN": "Smith",                   "AGE": 30,                   "FN": "John",                   "GENDER": "Male",                   "FirstName": "John",                   "LastName": "Smith",                   "partyId": "a0q1I000001emNfQAI"                 },               ],               "AUTO": [{                   "autoLicNum": "Lexus",                   "autoModel": "LX250",                   "autoYear": 2015,                   "instanceKey": "2015 Lexus LX250",                   "BodyClass": "Sedan/Saloon",                   "VehicleType": "PASSENGER CAR",                   "isPrimary": true                 },                 {                   "autoLicNum": "Honda",                   "autoModel": "Odyssey",                   "autoYear": 2006,                   "instanceKey": "2006 Honda Odyssey",                   "BodyClass": "Minivan",                   "VehicleType": "MULTIPURPOSE PASSENGER VEHICLE (MPV)",                   "isPrimary": true                 }               ]             },             "accountId": "0011I00000QknfjQAB",             "opportunityId": "0061I00000AV8gBQAT"           }`

The JSON inside the `inputKey` includes several key/value pairs the service needs to create or update a quote.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d250849e1030">
              <p style="margin-bottom:0;">Key</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d250849e1036">
              <p style="margin-bottom:0;">Value</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d250849e1030 ">
              <p style="margin-bottom:0;">
                <code>opportunityId</code>
              </p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d250849e1036 ">
              <p style="margin-bottom:0;">The generated opportunity Id.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d250849e1030 ">
              <p style="margin-bottom:0;">
                <code>accountId</code>
              </p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d250849e1036 ">
              <p style="margin-bottom:0;">The generated account Id.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d250849e1030 ">
              <p style="margin-bottom:0;">
                <code>endDate</code>
              </p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d250849e1036 ">
              <p>Optional.</p>
              <p style="margin-bottom:0;">The date that the policy expires.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d250849e1030 ">
              <p style="margin-bottom:0;">
                <code>effectiveDate</code>
              </p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d250849e1036 ">
              <p style="margin-bottom:0;">The date that the policy goes into effect.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d250849e1030 ">
              <p style="margin-bottom:0;">
                <code>productConfigurationDetail</code>
              </p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d250849e1036 ">
              <p>An array of records that follow the product JSON structure model.</p>
              <p>A root quote line item will be created or modified for each product record in the array.</p>
              <p style="margin-bottom:0;">To learn about the structure and contents of a product, see the Product JSON Structure Model.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d250849e1030 ">
              <p style="margin-bottom:0;">
                <code>additionalFields</code>
              </p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d250849e1036 ">
              <p>Optional.</p>
              <p style="margin-bottom:0;">The <code>additionalFields</code> key applies only to key/value pairs for root quotes, not quote line items. For quote line items, add additionalFields using the <code>productConfigurationDetail</code> JSON.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d250849e1030 ">
              <p style="margin-bottom:0;">
                <code>insuredItems</code>
              </p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d250849e1036 ">
              <p style="margin-bottom:0;">The key/value pairs of the insured items the service uses to create the quote line items for insured items.</p>
            </td>

          </tr>
        </tbody>
      </table>

Whether your quote includes a single instance of an insured item or multiple insured items, format the `insuredItems` node with an array of records.

`"insuredItems": {   "DRIVER": [{     "isPrimary": false,     "instanceKey": null,     "additionalFields": {},     "productCode": "DRIVER",     "productId": "01t1I000002fuByQAI",     "FN": null,     "GENDER": null,     "LN": null,     "partyId": null   }],   "AUTO": [{     "isPrimary": true,     "instanceKey": null,     "additionalFields": {},     "productCode": "AUTO",     "productId": "01t1I000002fuBtQAI",     "autoBrakes": false,     "est_annual_mileage": "10001-20000",     "autoLicNum": null,     "autoModel": null,     "autoStyle": null,     "autoVIN": null,     "autoYear": ""   }] }`

For a single instance of an insured item that's directly under the root product in the product hierarchy, you can use the format in this example. The `insuredItems` records here include the insured items and the values the user selected for each one. We support this input JSON but it's from an earlier release and we don't recommend it.

`"insuredItems": {   "smallBusiness": {     "protectionClass": 3,     "yearBuilding": 2000,     "yearWiring": 2000,     "yearRoof": 2003,     "yearPlumbing": 2000,     "yearBusiness": 2002,     "businessParkingLot": "no",     "legalForm": "sole",     "busLocation": "standalone",     "busHours": 8,     "busEmployees": 24,     "bldgSprinker": "Y",     "bldgFrame": "frame",     "bldgAlarm": "none",     "ageWiring": 18,     "ageRoof": 15,     "agePlumbing": 18,     "ageBusiness": 16,     "ageBuilding": 18,     "SIC": "5451",     "SICCategory": "Food Stores"`

For new quotes, if `createOpportunity` is `true` and no `opportunityId` is provided, the service creates a new Opportunity record using the `OpportunityDetails` JSON node from the `inputKey`. Use the input format `OpportunityDetails:FieldName`. Here's an example of an `OpportunityDetails` node.

```
"OpportunityDetails": {
      "AccountId": "0015f00000DSFgqAAH",
      "Name": "Auto Quote: Rachel Adams (2022-01-03)",
      "StageName": "Qualification",
      "CloseDate": "2022-01-03"
    },
```

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

preTransformBundle Alternative

Alternately, you can define a DataRaptor transform that maps the data that's passed into the input JSON into the form the service needs. This DataRaptor’s output JSON is the `userInputs` JSON defined in the product view’s API tab. Set the `preTransformBundle` option to the name of the DataRaptor to have the service use the DataRaptor.

## Output JSON

The service returns the quote ID of the newly created quote. It also returns quote details if the `returnQuote` input is `true`, and the opportunity ID if `createOpportunity` is `true` and no `opportunityId` is provided.

`{   "quoteDetail": {     "stmpbhins04__PrimaryRootItemId__c": "0QLR00000000e3NOAQ",     "stmpbhins04__TotalPremiumforTerm__c": 2000,     "stmpbhins04__MonthlyPremium__c": 166.66666666666666,     "stmpbhins04__StandardPremium__c": 2000,     "Id": "0Q0R00000000WplKAE",     "stmpbhins04__EndDate__c": "2022-05-04",     "stmpbhins04__EffectiveDate__c": "2021-05-05",     "stmpbhins04__Term__c": "Annual",     "Name": "Auto Root",     "OpportunityId": "006R0000002xk8QIAQ",     "Pricebook2Id": "01sR0000001GULqIAO"   },   "quoteId": "0Q0R00000000WplKAE",   "opportunityId": "006R0000002xk8QIAQ",   "error": "OK" }`