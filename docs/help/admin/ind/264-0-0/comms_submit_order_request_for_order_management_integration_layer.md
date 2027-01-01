---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 261ac68cf647f30117fb5dcf0786f03605294d105aa3075a3c5bda1ad4b086e5
title: Submit Order Request for Order Management Integration Layer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_submit_order_request_for_order_management_integration_layer.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_submit_order_request_for_order_management_integration_layer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6116b6f6116dc2c2c3d0f6b0b0be15cd10178ca4b565a08e1c1c4cdce866608d
description: If the order management system requires more details than those available in the order, Order Management Integration Layer provides a way to query for details such as the order header record and order product records.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Submit Order Request for Order Management Integration Layer

If the order management system requires more details than those available in the order, Order Management Integration Layer provides a way to query for details such as the order header record and order product records.

## Sample Submit Order Request

```
{
  "orders": [
    {
      "supplementalAction": null,
      "supersededOrderId": null,
      "orderStatus": "Ready To Submit",
      "orderReferenceNumber": null,
      "orderPricings": [
        {
          "subAction": null,
          "source": "Promotion",
          "sequence": 2001,
          "requestDate": null,
          "pricingVariable": {
            "code": "OT_STD_PRC_ADJ_PCT"
          },
          "pricingElement": {
            "globalKey": "1eacf022-0648-1dd3-272e-986a120c58ea"
          },
          "orderItemId": "8024R000000p73zQAA",
          "orderAppliedPromotionId": "a364R000001lEPIQA2",
          "name": "a3D4R000000rNUh",
          "fulfilmentStatus": null,
          "fields": null,
          "estimatedStartDate": null,
          "estimatedEndDate": null,
          "appliesTo": null,
          "amount": null,
          "adjustmentValue": -20.00,
          "action": "Add"
        },
        {
          "subAction": null,
          "source": "Promotion",
          "sequence": 2001,
          "requestDate": null,
          "pricingVariable": {
            "code": "REC_MNTH_STD_PRC_ADJ_PCT"
          },
          "pricingElement": {
            "globalKey": "fbef14ff-6f91-bfc8-6eb7-eac71b0af37b"
          },
          "orderItemId": "8024R000000p73zQAA",
          "orderAppliedPromotionId": "a364R000001lEPIQA2",
          "name": "a3D4R000000rNUi",
          "fulfilmentStatus": null,
          "fields": null,
          "estimatedStartDate": null,
          "estimatedEndDate": null,
          "appliesTo": null,
          "amount": null,
          "adjustmentValue": -20.00,
          "action": "Add"
        },
        {
          "subAction": null,
          "source": "Discount",
          "sequence": 4001,
          "requestDate": null,
          "pricingVariable": {
            "code": "REC_MNTH_STD_PRC_ADJ_PCT"
          },
          "pricingElement": null,
          "orderItemId": "8024R000000p73uQAA",
          "orderAppliedPromotionId": "a364R000001lEPNQA2",
          "name": "edbcc744-67c4-d775-842e-60e384aa4eb1",
          "fulfilmentStatus": null,
          "fields": null,
          "estimatedStartDate": null,
          "estimatedEndDate": null,
          "appliesTo": null,
          "amount": null,
          "adjustmentValue": -10.00,
          "action": "Add"
        },
        {
          "subAction": null,
          "source": "Discount",
          "sequence": 4001,
          "requestDate": null,
          "pricingVariable": {
            "code": "OT_STD_PRC_ADJ_PCT"
          },
          "pricingElement": null,
          "orderItemId": "8024R000000p73uQAA",
          "orderAppliedPromotionId": "a364R000001lEPNQA2",
          "name": "edbcc744-67c4-d775-842e-60e384aa4eb1",
          "fulfilmentStatus": null,
          "fields": null,
          "estimatedStartDate": null,
          "estimatedEndDate": null,
          "appliesTo": null,
          "amount": null,
          "adjustmentValue": -10.00,
          "action": "Add"
        },
        {
          "subAction": null,
          "source": "Agent",
          "sequence": 3001,
          "requestDate": null,
          "pricingVariable": {
            "code": "REC_MNTH_STD_PRC_ADJ_ABS"
          },
          "pricingElement": null,
          "orderItemId": "8024R000000p73vQAA",
          "orderAppliedPromotionId": null,
          "name": "a3D4R000000rNUr",
          "fulfilmentStatus": null,
          "fields": null,
          "estimatedStartDate": null,
          "estimatedEndDate": null,
          "appliesTo": null,
          "amount": null,
          "adjustmentValue": -2.00,
          "action": "Add"
        }
      ],
      "orderItems": [
        {
          "supplementalAction": null,
          "supersededOrderItemId": null,
          "subAction": "Reassign",
          "specifiedBy": {
            "productName": "OdinTel Broadband Connection",
            "globalKey": "d2f3674e-4fa3-ebb3-a2e3-fe23f596ac44"
          },
          "serviceAccountName": "OdinCustomer",
          "serviceAccountId": "0014R00002gbHwTQAU",
          "quantity": 1.00,
          "previousSupplementalAction": null,
          "orderItemId": "8024R000000p73qQAA",
          "orderId": "8014R000000AQGrQAO",
          "lineNumber": "0001.0001",
          "isFreshCancellation": false,
          "fulfilmentStatus": null,
          "firstVersionOrderItemId": null,
          "fields": {
            "Order.Account.Name": "OdinCustomer"
          },
          "describedBy": null,
          "billingAccountName": "OdinCustomer",
          "billingAccountId": "0014R00002gbHwTQAU",
          "assetReferenceId": "9da4740e-2cd8-321b-e03f-79845954ed5b",
          "action": "Disconnect"
        },
        {
          "supplementalAction": null,
          "supersededOrderItemId": null,
          "subAction": "Reassign",
          "specifiedBy": {
            "productName": "OdinTel provided NetGear Wifi Router",
            "globalKey": "7352c8a7-24c5-6a1c-c3ed-806cffa59367"
          },
          "serviceAccountName": "OdinCustomer",
          "serviceAccountId": "0014R00002gbHwTQAU",
          "quantity": 1.00,
          "previousSupplementalAction": null,
          "orderItemId": "8024R000000p73rQAA",
          "orderId": "8014R000000AQGrQAO",
          "lineNumber": "0001.0002",
          "isFreshCancellation": false,
          "fulfilmentStatus": null,
          "firstVersionOrderItemId": null,
          "fields": {
            "Order.Account.Name": "OdinCustomer"
          },
          "describedBy": null,
          "billingAccountName": "OdinCustomer",
          "billingAccountId": "0014R00002gbHwTQAU",
          "assetReferenceId": "4381eba6-e5f5-55a9-3d56-36ce3eded59f",
          "action": "Disconnect"
        },
        {
          "supplementalAction": null,
          "supersededOrderItemId": null,
          "subAction": "Replace",
          "specifiedBy": {
            "productName": "OdinTel Student Internet Offer",
            "globalKey": "447e4627-925d-5279-6973-1532a8a01cc4"
          },
          "serviceAccountName": "OdinCustomer",
          "serviceAccountId": "0014R00002gbHwTQAU",
          "quantity": 1.00,
          "previousSupplementalAction": null,
          "orderItemId": "8024R000000p73pQAA",
          "orderId": "8014R000000AQGrQAO",
          "lineNumber": "0001",
          "isFreshCancellation": false,
          "fulfilmentStatus": null,
          "firstVersionOrderItemId": null,
          "fields": {
            "Order.Account.Name": "OdinCustomer"
          },
          "describedBy": null,
          "billingAccountName": "OdinCustomer",
          "billingAccountId": "0014R00002gbHwTQAU",
          "assetReferenceId": "41b97b5c-2382-1a45-563c-409e08b4402a",
          "action": "Disconnect"
        },
        {
          "supplementalAction": null,
          "supersededOrderItemId": null,
          "subAction": "Replace",
          "specifiedBy": {
            "productName": "OdinTel Internet Offer",
            "globalKey": "afb2cc8b-d89b-50d3-6c5d-b08924f0aee0"
          },
          "serviceAccountName": "OdinCustomer",
          "serviceAccountId": "0014R00002gbHwTQAU",
          "quantity": 1.00,
          "previousSupplementalAction": null,
          "orderItemId": "8024R000000p73uQAA",
          "orderId": "8014R000000AQGrQAO",
          "lineNumber": "0002",
          "isFreshCancellation": false,
          "fulfilmentStatus": null,
          "firstVersionOrderItemId": null,
          "fields": {
            "Order.Account.Name": "OdinCustomer"
          },
          "describedBy": null,
          "billingAccountName": "OdinCustomer",
          "billingAccountId": "0014R00002gbHwTQAU",
          "assetReferenceId": "ba32e205-ed5c-3a81-7262-b5e865fa9475",
          "action": "Add"
        },
        {
          "supplementalAction": null,
          "supersededOrderItemId": null,
          "subAction": "Reassign",
          "specifiedBy": {
            "productName": "OdinTel Broadband Connection",
            "globalKey": "d2f3674e-4fa3-ebb3-a2e3-fe23f596ac44"
          },
          "serviceAccountName": "OdinCustomer",
          "serviceAccountId": "0014R00002gbHwTQAU",
          "quantity": 1.00,
          "previousSupplementalAction": null,
          "orderItemId": "8024R000000p73vQAA",
          "orderId": "8014R000000AQGrQAO",
          "lineNumber": "0002.0001",
          "isFreshCancellation": false,
          "fulfilmentStatus": null,
          "firstVersionOrderItemId": null,
          "fields": {
            "Order.Account.Name": "OdinCustomer"
          },
          "describedBy": null,
          "billingAccountName": "OdinCustomer",
          "billingAccountId": "0014R00002gbHwTQAU",
          "assetReferenceId": "0d31567b-68eb-e244-52b0-e5fbd87cf086",
          "action": "Add"
        },
        {
          "supplementalAction": null,
          "supersededOrderItemId": null,
          "subAction": "Reassign",
          "specifiedBy": {
            "productName": "OdinTel provided NetGear Wifi Router",
            "globalKey": "7352c8a7-24c5-6a1c-c3ed-806cffa59367"
          },
          "serviceAccountName": "OdinCustomer",
          "serviceAccountId": "0014R00002gbHwTQAU",
          "quantity": 1.00,
          "previousSupplementalAction": null,
          "orderItemId": "8024R000000p73wQAA",
          "orderId": "8014R000000AQGrQAO",
          "lineNumber": "0002.0002",
          "isFreshCancellation": false,
          "fulfilmentStatus": null,
          "firstVersionOrderItemId": null,
          "fields": {
            "Order.Account.Name": "OdinCustomer"
          },
          "describedBy": null,
          "billingAccountName": "OdinCustomer",
          "billingAccountId": "0014R00002gbHwTQAU",
          "assetReferenceId": "a15fa8bd-9793-9c03-ff09-0f7544498247",
          "action": "Add"
        },
        {
          "supplementalAction": null,
          "supersededOrderItemId": null,
          "subAction": null,
          "specifiedBy": {
            "productName": "OdinTel 4g Data",
            "globalKey": "5de352ac-8764-2666-7cb9-bdf234421b6a"
          },
          "serviceAccountName": "OdinCustomer",
          "serviceAccountId": "0014R00002gbHwTQAU",
          "quantity": 1.00,
          "previousSupplementalAction": null,
          "orderItemId": "8024R000000p73zQAA",
          "orderId": "8014R000000AQGrQAO",
          "lineNumber": "0003",
          "isFreshCancellation": false,
          "fulfilmentStatus": null,
          "firstVersionOrderItemId": null,
          "fields": {
            "Order.Account.Name": "OdinCustomer"
          },
          "describedBy": null,
          "billingAccountName": "OdinCustomer",
          "billingAccountId": "0014R00002gbHwTQAU",
          "assetReferenceId": "674e2819-89f3-218a-215c-604b823142c7",
          "action": "Add"
        }
      ],
      "orderItemRelationships": [
        {
          "relationshipType": "Replacement",
          "relatedOrderItemId": "8024R000000p73pQAA",
          "relatedAssetReferenceId": null,
          "productRelationshipIdentifier": null,
          "orderItemId": "8024R000000p73uQAA",
          "orderId": "8014R000000AQGrQAO",
          "action": null
        },
        {
          "relationshipType": "Reassignment",
          "relatedOrderItemId": "8024R000000p73qQAA",
          "relatedAssetReferenceId": null,
          "productRelationshipIdentifier": null,
          "orderItemId": "8024R000000p73vQAA",
          "orderId": "8014R000000AQGrQAO",
          "action": null
        },
        {
          "relationshipType": "Reassignment",
          "relatedOrderItemId": "8024R000000p73rQAA",
          "relatedAssetReferenceId": null,
          "productRelationshipIdentifier": null,
          "orderItemId": "8024R000000p73wQAA",
          "orderId": "8014R000000AQGrQAO",
          "action": null
        }
      ],
      "orderId": "8014R000000AQGrQAO",
      "orderAppliedPromotions": [
        {
          "subAction": null,
          "sequence": null,
          "requestDate": null,
          "reasonForCancellation": null,
          "promotionDefinition": {
            "globalKey": "b657f2d7-0c35-6ea5-730c-6cce9ed2b809"
          },
          "pricingStartDate": null,
          "pricingEndDate": null,
          "name": "a364R000001lEPI",
          "fulfilmentStatus": null,
          "fields": null,
          "discount": {
            
          },
          "commitmentStartDate": null,
          "commitmentEndDate": null,
          "appliesTo": null,
          "action": "Add"
        },
        {
          "subAction": null,
          "sequence": null,
          "requestDate": null,
          "reasonForCancellation": null,
          "promotionDefinition": null,
          "pricingStartDate": null,
          "pricingEndDate": null,
          "name": "edbcc744-67c4-d775-842e-60e384aa4eb1",
          "fulfilmentStatus": null,
          "fields": null,
          "discount": {
            "id": "a394R000000rcVlQAI",
            "source": "OrderDiscount__c",
            "referenceNumber": "edbcc744-67c4-d775-842e-60e384aa4eb1"
          },
          "commitmentStartDate": null,
          "commitmentEndDate": null,
          "appliesTo": null,
          "action": "Add"
        }
      ],
      "isActiveOrderVersion": false,
      "fulfilmentStatus": null,
      "firstVersionOrderId": null,
      "fields": {
        "Account.Name": "OdinCustomer"
      },
      "accountName": "OdinCustomer",
      "accountId": "0014R00002gbHwTQAU"
    }
  ]
}
```

## Sample Order Request

```
String methodName = 'queryOrders';
Id orderId = '8014R000000AQGrQAO';

Map<String, List<String>> additionalFieldsList = new Map <String, List<String>> {
 'Order' => new List<String> {
  'Account.Name'
 },
 'OrderItem' => new List<String> {
  'Order.Account.Name'
 }
};

Map<String, Object> inputs = new Map<String, Object> {
 'orderIdList' => new List<Id> {
  orderId
 },
 'sObjTypeToAdditionalFieldsMap' => additionalFieldsList
};

Map<String, Object> output = new Map<String, Object> ();
Map<String, Object> options = new Map<String, Object> ();

vlocity_cmt.OdinAppHandler handler = new vlocity_cmt.OdinAppHandler();
handler.invokeMethod(methodName, inputs, output, options);
vlocity_cmt.VlocitySubmitOrderRequest orderRequest = (vlocity_cmt.VlocitySubmitOrderRequest) output.get('orderRequest');

System.debug(orderRequest.serialize());
```

## Order Request Fields

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_important.png)

Important

Field values that include Salesforce IDs are truncated if they are 15 characters.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Order Request Fields">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d334882e66">
              <p style="margin-bottom:0;">Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d334882e72">
              <p style="margin-bottom:0;">Name in Interface</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d334882e78">
              <p style="margin-bottom:0;">Datatype</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d334882e84">
              <p style="margin-bottom:0;">Values</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e66 ">
              <p style="margin-bottom:0;">Account.Name</p>
            </td>

            <td data-label="Name in Interface" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e72 ">
              <p style="margin-bottom:0;">accountName</p>
            </td>

            <td data-label="Datatype" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e78 ">
              <p style="margin-bottom:0;">String</p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e84 ">
              <p style="margin-bottom:0;">String</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e66 ">
              <p style="margin-bottom:0;">AccountId</p>
            </td>

            <td data-label="Name in Interface" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e72 ">
              <p style="margin-bottom:0;">accountId</p>
            </td>

            <td data-label="Datatype" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e78 ">
              <p style="margin-bottom:0;">ID</p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e84 ">
              <p style="margin-bottom:0;">Salesforce ID</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e66 ">
              <p style="margin-bottom:0;">EffectiveDate</p>
            </td>

            <td data-label="Name in Interface" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e72 ">
              <p style="margin-bottom:0;">effectiveDate</p>
            </td>

            <td data-label="Datatype" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e78 ">
              <p style="margin-bottom:0;">Date</p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e84 ">

            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e66 ">
              <p style="margin-bottom:0;">Name</p>
            </td>

            <td data-label="Name in Interface" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e72 ">
              <p style="margin-bottom:0;">name</p>
            </td>

            <td data-label="Datatype" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e78 ">
              <p style="margin-bottom:0;">String</p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e84 ">
              <p style="margin-bottom:0;">The name of the object</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e66 ">
              <p style="margin-bottom:0;">Pricebook2Id</p>
            </td>

            <td data-label="Name in Interface" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e72 ">
              <p style="margin-bottom:0;">pricebookId</p>
            </td>

            <td data-label="Datatype" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e78 ">
              <p style="margin-bottom:0;">ID</p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e84 ">
              <p style="margin-bottom:0;">Salesforce ID</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e66 ">
              <p style="margin-bottom:0;">RecordType.Name</p>
            </td>

            <td data-label="Name in Interface" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e72 ">
              <p style="margin-bottom:0;">recordTypeName</p>
            </td>

            <td data-label="Datatype" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e78 ">
              <p style="margin-bottom:0;">String</p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e84 ">
              <p style="margin-bottom:0;">Names of Order's Record Types</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e66 ">
              <p style="margin-bottom:0;">RecordTypeId</p>
            </td>

            <td data-label="Name in Interface" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e72 ">
              <p style="margin-bottom:0;">recordTypeId</p>
            </td>

            <td data-label="Datatype" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e78 ">
              <p style="margin-bottom:0;">ID</p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e84 ">
              <p style="margin-bottom:0;">Salesforce ID</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e66 ">
              <p>Salesforce fields required for the order management system's order processing.</p>
              <p style="margin-bottom:0;">You can implement a hook for such fields.</p>
            </td>

            <td data-label="Name in Interface" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e72 ">
              <p>fields</p>
              <p>Example: fields.key1: value1</p>
              <p style="margin-bottom:0;">fields.key2: value2</p>
            </td>

            <td data-label="Datatype" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e78 ">
              <p style="margin-bottom:0;">The datatype depends on the field being queried.</p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e84 ">
              <p style="margin-bottom:0;">These fields are defined in Salesforce.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e66 ">
              <p style="margin-bottom:0;">vlocity_cmt__DefaultServiceAccountId__c</p>
            </td>

            <td data-label="Name in Interface" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e72 ">
              <p style="margin-bottom:0;">serviceAccountId</p>
            </td>

            <td data-label="Datatype" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e78 ">
              <p style="margin-bottom:0;">ID</p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e84 ">
              <p style="margin-bottom:0;">Salesforce ID</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e66 ">
              <p style="margin-bottom:0;">vlocity_cmt__FirstVersionOrderIdentifier__c</p>
            </td>

            <td data-label="Name in Interface" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e72 ">
              <p style="margin-bottom:0;">firstVersionOrderId</p>
            </td>

            <td data-label="Datatype" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e78 ">
              <p style="margin-bottom:0;">String</p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e84 ">
              <p>The value of the FirstVersionOrderIdentifier__c field</p>
              <p>If the value is null or equal to the ID field, it is an original order.</p>
              <p>For CME Winter '20 and later releases, the Supplemental Action field will have a value of null for <code>Follow-On</code>.</p>
              <p style="margin-bottom:0;">If it is a supplemental order, it will have the ID of the original order. In this case, the Supplemental Action field will have a value of <code>Cancel</code> or <code>Amend</code>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e66 ">
              <p style="margin-bottom:0;">vlocity_cmt__OrderStatus__c</p>
            </td>

            <td data-label="Name in Interface" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e72 ">
              <p style="margin-bottom:0;">orderStatus</p>
            </td>

            <td data-label="Datatype" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e78 ">
              <p style="margin-bottom:0;">String</p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e84 ">
              <ul>
                <li>
                  <p><code>Ready To Submit</code>: Not yet submitted to OM</p>
                </li>

                <li>
                  <p><code>Activated</code>: The order has been fulfilled and assets are created in Salesforce.</p>
                </li>

                <li>
                  <p><code>Amend</code> Requested: Order's fulfillment is requested to be frozen in OM. CPQ allows you to create and submit a supplemental order when the order is in this state.</p>
                </li>

                <li>
                  <p><code>Amended</code>: The order fulfillment step is complete. Assets have been created.</p>
                </li>

                <li>
                  <p><code>Cancelled</code>: The order fulfillment step is complete. Assets have been created.</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e66 ">
              <p style="margin-bottom:0;">vlocity_cmt__SupersededOrderId__c</p>
            </td>

            <td data-label="Name in Interface" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e72 ">
              <p style="margin-bottom:0;">supersededOrderId</p>
            </td>

            <td data-label="Datatype" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e78 ">
              <p style="margin-bottom:0;">ID</p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e84 ">
              <p>Salesforce ID</p>
              <p style="margin-bottom:0;">Trimmed to 15 characters</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Order Product Fields">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d334882e505">
              <p style="margin-bottom:0;">Field Name in Salesforce</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d334882e511">
              <p style="margin-bottom:0;">Name on Interface</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d334882e517">
              <p style="margin-bottom:0;">DataType</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d334882e523">
              <p style="margin-bottom:0;">Values</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field Name in Salesforce" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e505 ">
              <p style="margin-bottom:0;">Decimal</p>
            </td>

            <td data-label="Name on Interface" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e511 ">
              <p style="margin-bottom:0;">decimal</p>
            </td>

            <td data-label="DataType" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e517 ">
              <p style="margin-bottom:0;">Decimal</p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e523 ">

            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name in Salesforce" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e505 ">
              <p style="margin-bottom:0;">UnitPrice</p>
            </td>

            <td data-label="Name on Interface" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e511 ">
              <p style="margin-bottom:0;">unitPrice</p>
            </td>

            <td data-label="DataType" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e517 ">
              <p style="margin-bottom:0;">Double</p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e523 ">

            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name in Salesforce" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e505 ">
              <p style="margin-bottom:0;">vlocity_cmt__Action__c</p>
            </td>

            <td data-label="Name on Interface" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e511 ">
              <p style="margin-bottom:0;">action</p>
            </td>

            <td data-label="DataType" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e517 ">
              <p style="margin-bottom:0;">String</p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e523 ">
              <ul>
                <li>
                  <p>Add</p>
                </li>

                <li>
                  <p>Existing</p>
                </li>

                <li>
                  <p>Change</p>
                </li>

                <li>
                  <p>Disconnect</p>
                </li>

                <li>
                  <p>Suspend</p>
                </li>

                <li>
                  <p>Resume</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name in Salesforce" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e505 ">
              <p style="margin-bottom:0;">vlocity_cmt__AssetReferenceId__c</p>
            </td>

            <td data-label="Name on Interface" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e511 ">
              <p style="margin-bottom:0;">billingAccountName</p>
            </td>

            <td data-label="DataType" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e517 ">
              <p style="margin-bottom:0;">assetReferenceId</p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e523 ">

            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name in Salesforce" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e505 ">
              <p style="margin-bottom:0;">vlocity_cmt__BillingAccountId__c</p>
            </td>

            <td data-label="Name on Interface" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e511 ">
              <p style="margin-bottom:0;">billingAccountId</p>
            </td>

            <td data-label="DataType" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e517 ">
              <p style="margin-bottom:0;">ID</p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e523 ">

            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name in Salesforce" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e505 ">
              <p style="margin-bottom:0;">vlocity_cmt__BillingAccountId__r.Name</p>
            </td>

            <td data-label="Name on Interface" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e511 ">
              <p style="margin-bottom:0;">billingAccountName</p>
            </td>

            <td data-label="DataType" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e517 ">
              <p style="margin-bottom:0;">ID</p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e523 ">

            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name in Salesforce" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e505 ">
              <p style="margin-bottom:0;">vlocity_cmt__LineNumber__c</p>
            </td>

            <td data-label="Name on Interface" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e511 ">
              <p style="margin-bottom:0;">lineNumber</p>
            </td>

            <td data-label="DataType" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e517 ">
              <p style="margin-bottom:0;">String</p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e523 ">

            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name in Salesforce" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e505 ">
              <p style="margin-bottom:0;">vlocity_cmt__RootItemId__r.vlocity_cmt__LineNumber__c</p>
            </td>

            <td data-label="Name on Interface" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e511 ">
              <p style="margin-bottom:0;">topOILineNumber</p>
            </td>

            <td data-label="DataType" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e517 ">
              <p style="margin-bottom:0;">String</p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e523 ">

            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name in Salesforce" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e505 ">
              <p style="margin-bottom:0;">vlocity_cmt__ServiceAccountId__c</p>
            </td>

            <td data-label="Name on Interface" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e511 ">
              <p style="margin-bottom:0;">serviceAccountId</p>
            </td>

            <td data-label="DataType" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e517 ">
              <p style="margin-bottom:0;">ID</p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e523 ">

            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name in Salesforce" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e505 ">
              <p style="margin-bottom:0;">vlocity_cmt__ServiceAccountId__r.Name</p>
            </td>

            <td data-label="Name on Interface" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e511 ">
              <p style="margin-bottom:0;">serviceAccountName</p>
            </td>

            <td data-label="DataType" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e517 ">
              <p style="margin-bottom:0;">String</p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e523 ">

            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name in Salesforce" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e505 ">
              <p style="margin-bottom:0;">vlocity_cmt__SubAction__c</p>
            </td>

            <td data-label="Name on Interface" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e511 ">
              <p style="margin-bottom:0;">subAction</p>
            </td>

            <td data-label="DataType" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e517 ">
              <p style="margin-bottom:0;">String</p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e523 ">
              <ul>
                <li>
                  <p>Move</p>
                </li>

                <li>
                  <p>Replace</p>
                </li>

                <li>
                  <p>Reassign</p>
                </li>

                <li>
                  <p>Cancel</p>
                </li>

              </ul>
              <p style="margin-bottom:0;">These are related to Change of Plan.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name in Salesforce" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e505 ">
              <p style="margin-bottom:0;">vlocity_cmt__SupplementalAction__c</p>
            </td>

            <td data-label="Name on Interface" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e511 ">
              <p style="margin-bottom:0;">supplementalAction</p>
            </td>

            <td data-label="DataType" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e517 ">
              <p style="margin-bottom:0;">String</p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e523 ">

            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name in Salesforce" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e505 ">
              <p style="margin-bottom:0;">Does not exist in salesforce. This value is computed while the order request is generated.</p>
            </td>

            <td data-label="Name on Interface" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e511 ">
              <p style="margin-bottom:0;">isFreshCancellation</p>
            </td>

            <td data-label="DataType" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e517 ">
              <p style="margin-bottom:0;">Boolean</p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e523 ">

            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name in Salesforce" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e505 ">
              <p style="margin-bottom:0;">Does not exist in the record. This value is retrieved using dot notation from vlocity_cmt__SupersededOrderItemId__r.vlocity_cmt__SupplementalAction__c</p>
            </td>

            <td data-label="Name on Interface" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e511 ">
              <p style="margin-bottom:0;">previousSupplementalAction</p>
            </td>

            <td data-label="DataType" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e517 ">
              <p style="margin-bottom:0;">String</p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e523 ">
              <ul>
                <li>
                  <p>null</p>
                </li>

                <li>
                  <p>No Change</p>
                </li>

                <li>
                  <p>Amend</p>
                </li>

                <li>
                  <p>Cancel</p>
                </li>

                <li>
                  <p>Create</p>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Promotion Fields">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d334882e992">
              <p style="margin-bottom:0;">Field Name in Salesforce</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d334882e998">
              <p style="margin-bottom:0;">Name in Interface</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d334882e1004">
              <p style="margin-bottom:0;">Datatype</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d334882e1010">
              <p style="margin-bottom:0;">Values</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field Name in Salesforce" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e992 ">
              <p style="margin-bottom:0;">Name</p>
            </td>

            <td data-label="Name in Interface" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e998 ">
              <p style="margin-bottom:0;">name</p>
            </td>

            <td data-label="Datatype" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1004 ">
              <p style="margin-bottom:0;">String</p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1010 ">

            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name in Salesforce" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e992 ">
              <p style="margin-bottom:0;">vlocity_cmt__AccountId__c</p>
            </td>

            <td data-label="Name in Interface" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e998 ">
              <p style="margin-bottom:0;">BillingAccountId</p>
            </td>

            <td data-label="Datatype" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1004 ">
              <p style="margin-bottom:0;">String (ID)</p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1010 ">
              <p>Salesforce ID</p>
              <p style="margin-bottom:0;">Trimmed to 15 characters</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name in Salesforce" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e992 ">
              <p style="margin-bottom:0;">vlocity_cmt__AccountDiscountId__c</p>
            </td>

            <td data-label="Name in Interface" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e998 ">
              <p style="margin-bottom:0;">AccountDiscountid</p>
            </td>

            <td data-label="Datatype" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1004 ">
              <p style="margin-bottom:0;">String (ID)</p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1010 ">
              <p>Salesforce ID</p>
              <p style="margin-bottom:0;">Trimmed to 15 characters</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name in Salesforce" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e992 ">
              <p style="margin-bottom:0;">vlocity_cmt__Action__c</p>
            </td>

            <td data-label="Name in Interface" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e998 ">
              <p style="margin-bottom:0;">Action</p>
            </td>

            <td data-label="Datatype" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1004 ">
              <p style="margin-bottom:0;">String</p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1010 ">
              <ul>
                <li>
                  <p>Add</p>
                </li>

                <li>
                  <p>Change</p>
                </li>

                <li>
                  <p>Disconnect</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name in Salesforce" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e992 ">
              <p style="margin-bottom:0;">vlocity_cmt__AppliesTo__c</p>
            </td>

            <td data-label="Name in Interface" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e998 ">
              <p style="margin-bottom:0;">AppliesTo</p>
            </td>

            <td data-label="Datatype" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1004 ">
              <p style="margin-bottom:0;">String</p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1010 ">
              <ul>
                <li>
                  <p>Account</p>
                </li>

                <li>
                  <p>Asset</p>
                </li>

                <li>
                  <p>Contract</p>
                </li>

                <li>
                  <p>Multiple Assets</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name in Salesforce" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e992 ">
              <p style="margin-bottom:0;">vlocity_cmt__AssetId__c</p>
            </td>

            <td data-label="Name in Interface" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e998 ">
              <p style="margin-bottom:0;">AssetId</p>
            </td>

            <td data-label="Datatype" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1004 ">
              <p style="margin-bottom:0;">String (ID)</p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1010 ">
              <p>Salesforce ID</p>
              <p style="margin-bottom:0;">Trimmed to 15 characters</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name in Salesforce" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e992 ">
              <p style="margin-bottom:0;">vlocity_cmt__PricingEndDate__c</p>
            </td>

            <td data-label="Name in Interface" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e998 ">
              <p style="margin-bottom:0;">BenefitEndDate</p>
            </td>

            <td data-label="Datatype" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1004 ">
              <p style="margin-bottom:0;">DateTime</p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1010 ">
              <p style="margin-bottom:0;">yyyy-MM-ddTHH:mm:ss.SSS+/-HHmm or yyyy-MM-ddTHH:mm:ss.SSSZ</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name in Salesforce" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e992 ">
              <p style="margin-bottom:0;">vlocity_cmt__PricingStartDate__c</p>
            </td>

            <td data-label="Name in Interface" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e998 ">
              <p style="margin-bottom:0;">BenefitStartDate</p>
            </td>

            <td data-label="Datatype" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1004 ">
              <p style="margin-bottom:0;">DateTime</p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1010 ">
              <p style="margin-bottom:0;">yyyy-MM-ddTHH:mm:ss.SSS+/-HHmm or yyyy-MM-ddTHH:mm:ss.SSSZ</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name in Salesforce" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e992 ">
              <p style="margin-bottom:0;">vlocity_cmt__CommitmentEndDate__c</p>
            </td>

            <td data-label="Name in Interface" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e998 ">
              <p style="margin-bottom:0;">CommitmentEndDate</p>
            </td>

            <td data-label="Datatype" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1004 ">
              <p style="margin-bottom:0;">DateTime</p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1010 ">
              <p style="margin-bottom:0;">yyyy-MM-ddTHH:mm:ss.SSS+/-HHmm or yyyy-MM-ddTHH:mm:ss.SSSZ</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name in Salesforce" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e992 ">
              <p style="margin-bottom:0;">vlocity_cmt__CommitmentStartDate__c</p>
            </td>

            <td data-label="Name in Interface" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e998 ">
              <p style="margin-bottom:0;">CommitmentStartDate</p>
            </td>

            <td data-label="Datatype" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1004 ">
              <p style="margin-bottom:0;">DateTime</p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1010 ">
              <p style="margin-bottom:0;">yyyy-MM-ddTHH:mm:ss.SSS+/-HHmm or yyyy-MM-ddTHH:mm:ss.SSSZ</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name in Salesforce" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e992 ">
              <p style="margin-bottom:0;">vlocity_cmt__ContractId__c</p>
            </td>

            <td data-label="Name in Interface" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e998 ">
              <p style="margin-bottom:0;">ContractId</p>
            </td>

            <td data-label="Datatype" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1004 ">
              <p style="margin-bottom:0;">String (ID)</p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1010 ">
              <p style="margin-bottom:0;">Salesforce ID</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name in Salesforce" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e992 ">
              <p style="margin-bottom:0;">vlocity_cmt__ContractDiscountId__c</p>
            </td>

            <td data-label="Name in Interface" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e998 ">
              <p style="margin-bottom:0;">ContractDiscountId</p>
            </td>

            <td data-label="Datatype" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1004 ">
              <p style="margin-bottom:0;">String (ID)</p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1010 ">
              <p style="margin-bottom:0;">Salesforce ID</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name in Salesforce" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e992 ">
              <p style="margin-bottom:0;">vlocity_cmt__FulfilmentStatus__c</p>
            </td>

            <td data-label="Name in Interface" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e998 ">
              <p style="margin-bottom:0;">FulfilmentStatus</p>
            </td>

            <td data-label="Datatype" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1004 ">
              <p style="margin-bottom:0;">String</p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1010 ">
              <ul>
                <li>
                  <p>Draft</p>
                </li>

                <li>
                  <p>In Progress</p>
                </li>

                <li>
                  <p>Activated</p>
                </li>

                <li>
                  <p>Superseded</p>
                </li>

                <li>
                  <p>Cancelled</p>
                </li>

                <li>
                  <p>PONR</p>
                </li>

                <li>
                  <p>Pending</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name in Salesforce" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e992 ">
              <p style="margin-bottom:0;">vlocity_cmt__OrderDiscountId__c</p>
            </td>

            <td data-label="Name in Interface" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e998 ">
              <p style="margin-bottom:0;">OrderDiscountId</p>
            </td>

            <td data-label="Datatype" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1004 ">
              <p style="margin-bottom:0;">String (ID)</p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1010 ">
              <p style="margin-bottom:0;">Salesforce ID</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name in Salesforce" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e992 ">
              <p style="margin-bottom:0;">vlocity_cmt__PromotionId__c</p>
            </td>

            <td data-label="Name in Interface" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e998 ">
              <p style="margin-bottom:0;">PromotionId</p>
            </td>

            <td data-label="Datatype" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1004 ">
              <p style="margin-bottom:0;">String (ID)</p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1010 ">
              <p style="margin-bottom:0;">Salesforce ID</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name in Salesforce" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e992 ">
              <p style="margin-bottom:0;">vlocity_cmt__ReasonForCancellation__c</p>
            </td>

            <td data-label="Name in Interface" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e998 ">
              <p style="margin-bottom:0;">ReasonForCancellation</p>
            </td>

            <td data-label="Datatype" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1004 ">
              <p style="margin-bottom:0;">String</p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1010 ">
              <p style="margin-bottom:0;">Free form text field. Any reason</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name in Salesforce" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e992 ">
              <p style="margin-bottom:0;">vlocity_cmt__RequestDate__c</p>
            </td>

            <td data-label="Name in Interface" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e998 ">
              <p style="margin-bottom:0;">RequestDate</p>
            </td>

            <td data-label="Datatype" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1004 ">
              <p style="margin-bottom:0;">DateTime</p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1010 ">
              <p style="margin-bottom:0;">yyyy-MM-ddTHH:mm:ss.SSS+/-HHmm or yyyy-MM-ddTHH:mm:ss.SSSZ</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name in Salesforce" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e992 ">
              <p style="margin-bottom:0;">vlocity_cmt__Sequence__c</p>
            </td>

            <td data-label="Name in Interface" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e998 ">
              <p style="margin-bottom:0;">Sequence</p>
            </td>

            <td data-label="Datatype" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1004 ">
              <p style="margin-bottom:0;">Number (18,0)</p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1010 ">

            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name in Salesforce" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e992 ">
              <p style="margin-bottom:0;">vlocity_cmt__SubAction__c</p>
            </td>

            <td data-label="Name in Interface" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e998 ">
              <p style="margin-bottom:0;">SubAction</p>
            </td>

            <td data-label="Datatype" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1004 ">
              <p style="margin-bottom:0;">String</p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1010 ">
              <ul>
                <li>
                  <p>Move</p>
                </li>

                <li>
                  <p>Cancel</p>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Order Pricing Fields">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d334882e1655">
              <p style="margin-bottom:0;">Field Name in Salesforce</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d334882e1661">
              <p style="margin-bottom:0;">Name in Interface</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d334882e1667">
              <p style="margin-bottom:0;">Datatype</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d334882e1673">
              <p style="margin-bottom:0;">Values</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field Name in Salesforce" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1655 ">
              <p style="margin-bottom:0;">Name</p>
            </td>

            <td data-label="Name in Interface" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1661 ">
              <p style="margin-bottom:0;">ReferenceNumber</p>
            </td>

            <td data-label="Datatype" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1667 ">
              <p style="margin-bottom:0;">String</p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1673 ">

            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name in Salesforce" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1655 ">
              <p style="margin-bottom:0;">vlocity_cmt__Action__c</p>
            </td>

            <td data-label="Name in Interface" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1661 ">
              <p style="margin-bottom:0;">Action</p>
            </td>

            <td data-label="Datatype" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1667 ">
              <p style="margin-bottom:0;">String</p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1673 ">
              <ul>
                <li>
                  <p>Add</p>
                </li>

                <li>
                  <p>Change</p>
                </li>

                <li>
                  <p>Disconnect</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name in Salesforce" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1655 ">
              <p style="margin-bottom:0;">vlocity_cmt__AdjustmentValue__c</p>
            </td>

            <td data-label="Name in Interface" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1661 ">
              <p style="margin-bottom:0;">AdjustmentValue</p>
            </td>

            <td data-label="Datatype" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1667 ">
              <p style="margin-bottom:0;">Decimal (or Double)</p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1673 ">

            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name in Salesforce" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1655 ">
              <p style="margin-bottom:0;">vlocity_cmt__Amount__c</p>
            </td>

            <td data-label="Name in Interface" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1661 ">
              <p style="margin-bottom:0;">Amount</p>
            </td>

            <td data-label="Datatype" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1667 ">
              <p style="margin-bottom:0;">Decimal (or Double)</p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1673 ">

            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name in Salesforce" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1655 ">
              <p style="margin-bottom:0;">vlocity_cmt__OrderAppliedPromotionId__c</p>
            </td>

            <td data-label="Name in Interface" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1661 ">
              <p style="margin-bottom:0;">AppliedPromotionId</p>
            </td>

            <td data-label="Datatype" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1667 ">
              <p style="margin-bottom:0;">String (ID)</p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1673 ">
              <p style="margin-bottom:0;">Salesforce ID</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name in Salesforce" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1655 ">
              <p style="margin-bottom:0;">vlocity_cmt__AppliesTo__c</p>
            </td>

            <td data-label="Name in Interface" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1661 ">
              <p style="margin-bottom:0;">Applies To</p>
            </td>

            <td data-label="Datatype" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1667 ">
              <p style="margin-bottom:0;">String</p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1673 ">
              <ul>
                <li>
                  <p>Account</p>
                </li>

                <li>
                  <p>Asset</p>
                </li>

                <li>
                  <p>Multiple Assets</p>
                </li>

                <li>
                  <p>Contract</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name in Salesforce" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1655 ">
              <p style="margin-bottom:0;">vlocity_cmt__EstimatedEndDate__c</p>
            </td>

            <td data-label="Name in Interface" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1661 ">
              <p style="margin-bottom:0;">EstimatedEndDate</p>
            </td>

            <td data-label="Datatype" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1667 ">
              <p style="margin-bottom:0;">DateTime</p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1673 ">
              <p style="margin-bottom:0;">yyyy-MM-ddTHH:mm:ss.SSS+/-HHmm or yyyy-MM-ddTHH:mm:ss.SSSZ</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name in Salesforce" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1655 ">
              <p style="margin-bottom:0;">vlocity_cmt__EstimatedStartDate__c</p>
            </td>

            <td data-label="Name in Interface" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1661 ">
              <p style="margin-bottom:0;">EstimatedStartDate</p>
            </td>

            <td data-label="Datatype" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1667 ">
              <p style="margin-bottom:0;">DateTime</p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1673 ">
              <p style="margin-bottom:0;">yyyy-MM-ddTHH:mm:ss.SSS+/-HHmm or yyyy-MM-ddTHH:mm:ss.SSSZ</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name in Salesforce" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1655 ">
              <p style="margin-bottom:0;">vlocity_cmt__FulfilmentStatus__c</p>
            </td>

            <td data-label="Name in Interface" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1661 ">
              <p style="margin-bottom:0;">FulfilmentStatus</p>
            </td>

            <td data-label="Datatype" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1667 ">
              <p style="margin-bottom:0;">String</p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1673 ">
              <ul>
                <li>
                  <p>Draft</p>
                </li>

                <li>
                  <p>In Progress</p>
                </li>

                <li>
                  <p>Activated</p>
                </li>

                <li>
                  <p>Superseded</p>
                </li>

                <li>
                  <p>Cancelled</p>
                </li>

                <li>
                  <p>PONR</p>
                </li>

                <li>
                  <p>Pending</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name in Salesforce" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1655 ">
              <p style="margin-bottom:0;">vlocity_cmt__OverrideDefinitionId__r.vlocity_cmt__GlobalKey__c</p>
            </td>

            <td data-label="Name in Interface" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1661 ">
              <p style="margin-bottom:0;">OverrideDefinitionId</p>
            </td>

            <td data-label="Datatype" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1667 ">
              <p style="margin-bottom:0;">String(Id)</p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1673 ">
              <p style="margin-bottom:0;">Salesforce ID</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name in Salesforce" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1655 ">
              <p style="margin-bottom:0;">vlocity_cmt__PriceListEntryId__r.vlocity_cmt__GlobalKey__c</p>
            </td>

            <td data-label="Name in Interface" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1661 ">
              <p style="margin-bottom:0;">PriceListEntryId</p>
            </td>

            <td data-label="Datatype" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1667 ">
              <p style="margin-bottom:0;">String(Id)</p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1673 ">
              <p style="margin-bottom:0;">Salesforce ID</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name in Salesforce" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1655 ">
              <p style="margin-bottom:0;">vlocity_cmt__PricingElementGlobalKey__c</p>
            </td>

            <td data-label="Name in Interface" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1661 ">
              <p style="margin-bottom:0;">PricingElementGlobalKey</p>
            </td>

            <td data-label="Datatype" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1667 ">
              <p style="margin-bottom:0;">String</p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1673 ">
              <p style="margin-bottom:0;">Salesforce ID</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name in Salesforce" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1655 ">
              <p style="margin-bottom:0;">vlocity_cmt__PricingElementVersionId__c</p>
            </td>

            <td data-label="Name in Interface" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1661 ">
              <p style="margin-bottom:0;">PricingElementVersionId</p>
            </td>

            <td data-label="Datatype" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1667 ">
              <p style="margin-bottom:0;">String (ID)</p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1673 ">
              <p style="margin-bottom:0;">Salesforce ID</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name in Salesforce" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1655 ">
              <p style="margin-bottom:0;">vlocity_cmt__PricingVariableId__r.vlocity_cmt__GlobalKey__c</p>
            </td>

            <td data-label="Name in Interface" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1661 ">
              <p style="margin-bottom:0;">PricingVariableId</p>
            </td>

            <td data-label="Datatype" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1667 ">
              <p style="margin-bottom:0;">String (ID)</p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1673 ">
              <p style="margin-bottom:0;">Salesforce ID</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name in Salesforce" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1655 ">
              <p style="margin-bottom:0;">vlocity_cmt__PromotionId__r.vlocity_cmt__GlobalKey__c</p>
            </td>

            <td data-label="Name in Interface" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1661 ">
              <p style="margin-bottom:0;">PromotionId</p>
            </td>

            <td data-label="Datatype" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1667 ">
              <p style="margin-bottom:0;">String (ID)</p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1673 ">
              <p style="margin-bottom:0;">Salesforce ID</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name in Salesforce" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1655 ">
              <p style="margin-bottom:0;">vlocity_cmt__RequestDate__c</p>
            </td>

            <td data-label="Name in Interface" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1661 ">
              <p style="margin-bottom:0;">RequestDate</p>
            </td>

            <td data-label="Datatype" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1667 ">
              <p style="margin-bottom:0;">DateTime</p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1673 ">
              <ul>
                <li>
                  <p>yyyy-MM-ddTHH:mm:ss.SSS+/-HHmm</p>
                </li>

                <li>
                  <p>yyyy-MM-ddTHH:mm:ss.SSSZ</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name in Salesforce" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1655 ">
              <p style="margin-bottom:0;">vlocity_cmt__Sequence__c</p>
            </td>

            <td data-label="Name in Interface" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1661 ">
              <p style="margin-bottom:0;">Sequence</p>
            </td>

            <td data-label="Datatype" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1667 ">
              <p style="margin-bottom:0;">Integer</p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1673 ">

            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name in Salesforce" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1655 ">
              <p style="margin-bottom:0;">vlocity_cmt__Source__c</p>
            </td>

            <td data-label="Name in Interface" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1661 ">
              <p style="margin-bottom:0;">Source</p>
            </td>

            <td data-label="Datatype" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1667 ">
              <p style="margin-bottom:0;">String</p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1673 ">
              <ul>
                <li>
                  <p>Agent</p>
                </li>

                <li>
                  <p>Promotion</p>
                </li>

                <li>
                  <p>Offer</p>
                </li>

                <li>
                  <p>Policy Action</p>
                </li>

                <li>
                  <p>ABP</p>
                </li>

                <li>
                  <p>Base</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name in Salesforce" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1655 ">
              <p style="margin-bottom:0;">vlocity_cmt__SubAction__c</p>
            </td>

            <td data-label="Name in Interface" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1661 ">
              <p style="margin-bottom:0;">SubAction</p>
            </td>

            <td data-label="Datatype" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1667 ">
              <p style="margin-bottom:0;">String</p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1673 ">
              <ul>
                <li>
                  <p>Move</p>
                </li>

                <li>
                  <p>Cancel</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name in Salesforce" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1655 ">
              <p style="margin-bottom:0;">vlocity_cmt__TimePlanId__r.vlocity_cmt__GlobalKey__c</p>
            </td>

            <td data-label="Name in Interface" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1661 ">
              <p style="margin-bottom:0;">TimePlanId</p>
            </td>

            <td data-label="Datatype" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1667 ">
              <p style="margin-bottom:0;">String</p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1673 ">

            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name in Salesforce" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1655 ">
              <p style="margin-bottom:0;">vlocity_cmt__TimePolicyId__r.vlocity_cmt__GlobalKey__c</p>
            </td>

            <td data-label="Name in Interface" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1661 ">
              <p style="margin-bottom:0;">TimePolicyId</p>
            </td>

            <td data-label="Datatype" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1667 ">
              <p style="margin-bottom:0;">String</p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e1673 ">

            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Order Product Relationship">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d334882e2399">
              <p style="margin-bottom:0;">Field Name in Salesforce</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d334882e2405">
              <p style="margin-bottom:0;">Name in Interface</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d334882e2411">
              <p style="margin-bottom:0;">Datatype</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d334882e2417">
              <p style="margin-bottom:0;">Values</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field Name in Salesforce" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e2399 ">
              <p style="margin-bottom:0;">Action__c</p>
            </td>

            <td data-label="Name in Interface" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e2405 ">
              <p style="margin-bottom:0;">action</p>
            </td>

            <td data-label="Datatype" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e2411 ">
              <p style="margin-bottom:0;">String</p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e2417 ">
              <ul>
                <li>
                  <p>Add</p>
                </li>

                <li>
                  <p>Delete</p>
                </li>

                <li>
                  <p>Existing</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name in Salesforce" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e2399 ">
              <p style="margin-bottom:0;">OrderItemId__c</p>
            </td>

            <td data-label="Name in Interface" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e2405 ">
              <p style="margin-bottom:0;">sourceOrderItemId</p>
            </td>

            <td data-label="Datatype" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e2411 ">
              <p style="margin-bottom:0;">ID</p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e2417 ">
              <p style="margin-bottom:0;">Salesforce ID</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name in Salesforce" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e2399 ">
              <p style="margin-bottom:0;">ProductRelationshipIdentifier__c</p>
            </td>

            <td data-label="Name in Interface" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e2405 ">
              <p style="margin-bottom:0;">relationshipIdentifier</p>
            </td>

            <td data-label="Datatype" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e2411 ">
              <p style="margin-bottom:0;">String</p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e2417 ">
              <p style="margin-bottom:0;">GUID</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name in Salesforce" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e2399 ">
              <p style="margin-bottom:0;">RelatedAssetReferenceId__c</p>
            </td>

            <td data-label="Name in Interface" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e2405 ">
              <p style="margin-bottom:0;">relatedAssetRefId</p>
            </td>

            <td data-label="Datatype" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e2411 ">
              <p style="margin-bottom:0;">String</p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e2417 ">
              <p style="margin-bottom:0;">GUID</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name in Salesforce" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e2399 ">
              <p style="margin-bottom:0;">RelatedOrderItemId__c</p>
            </td>

            <td data-label="Name in Interface" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e2405 ">
              <p style="margin-bottom:0;">relatedOrderItemId</p>
            </td>

            <td data-label="Datatype" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e2411 ">
              <p style="margin-bottom:0;">ID</p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e2417 ">
              <p style="margin-bottom:0;">Salesforce ID</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name in Salesforce" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e2399 ">
              <p style="margin-bottom:0;">RelationshipType__c</p>
            </td>

            <td data-label="Name in Interface" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e2405 ">
              <p style="margin-bottom:0;">relationshipType</p>
            </td>

            <td data-label="Datatype" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e2411 ">
              <p style="margin-bottom:0;">String</p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d334882e2417 ">
              <ul>
                <li>
                  <p>Movement</p>
                </li>

                <li>
                  <p>Replacement</p>
                </li>

                <li>
                  <p>Reassignment</p>
                </li>

                <li>
                  <p>ReliesOn</p>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>