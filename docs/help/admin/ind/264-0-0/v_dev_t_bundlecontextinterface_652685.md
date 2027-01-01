---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5f210ad7543152238e20ce5df15750dc9600b00191e3ce915cc44ed82634a63e
title: BundleContextInterface
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_bundlecontextinterface_652685.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_bundlecontextinterface_652685.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9f6d5cd8a1889bf14228ac637a29757d3c642c042b20c47d966dbfe2725aa005
description: Provides an optimized Map<String, Object> or List<Object> derived from the input.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# BundleContextInterface

Provides an optimized Map<String, Object> or List<Object> derived from the input.

## Type

Loosely typed

## Triggered When

Invoked by

## Signature

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d143260e48">
              <p style="margin-bottom:0;">Access</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d143260e53">
              <p style="margin-bottom:0;">Signature</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d143260e48 ">
              <p style="margin-bottom:0;">public</p>
            </td>
            <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d143260e53 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">VOIInvoker.invokeMethod('BundleContext',methodName, input, output, options);</code></pre>
            </td>
          </tr>
        </tbody>
      </table>

## Default Implementation

DefaultBundleContextImplementation

## Other Implementations

None

## Input

One of the following:

- JSON string
- Bundle wrapper
- Map of offer details
- JSON result

methodName: parserContextInput

Map<String, Object>: The list of bundle context key strings to be optimized to generate a bundle context key

contextRawObject type: String or Map<String, Object>

BundleParserType: Represents the input raw object format:

- Object type: String
- Possible values: JsonResult, BundleWrapper, or OfferDetails

Sample offer details format:

```
'{
  "offerDetails": {
    "offer": {
      "offerType": "Promotion",
      "childProducts": [
        {
          "priceKeys": [
            "01tf2000007bEs1AAE;;a30f2000002hqx5AAA;a2nf20000010cTOAAY"
          ],
          "Description": "iPhone 8",
          "Id": "01tf2000007bEs1AAE",
          "AttributeCategory": {
            "eb1f426d-3081-249f-42ec-41bc46a6c172": [
              {
                "$$AttributeDefinitionEnd$$": null,
                "attributeRunTimeInfo": {
                  "default": [],
                  "values": [],
                  "uiDisplayType": "Dropdown",
                  "dataType": "Picklist"
                },
                "valuedescription__c": null,
                "valuedatatype__c": "Picklist",
                "value__c": null,
                "uidisplaytype__c": "Dropdown",
                "rulemessage__c": null,
                "isrequired__c": false,
                "id": "a1if2000002z3hXAAQ",
                "querylabel__c": null,
                "isquerydriven__c": false,
                "isreadonly__c": false,
                "querycode__c": null,
                "objecttype__c": "Product2",
                "valueinnumber__c": null,
                "ishidden__c": false,
                "isconfigurable__c": false,
                "hasrule__c": false,
                "formatmask__c": null,
                "customconfiguitemplate__c": null,
                "categorydisplaysequence__c": 100,
                "displaysequence__c": "null",
                "attributedisplayname__c": "Color",
                "isactive__c": true,
                "attributecloneable__c": true,
                "attributefilterable__c": true,
                "attributedisplaysequence__c": "1",
                "attributeconfigurable__c": true,
                "attributeuniquecode__c": "Color",
                "categoryname__c": "Display",
                "categorycode__c": "eb1f426d-3081-249f-42ec-41bc46a6c172",
                "attributecategoryid__c": "a08f200000kUJa2AAG",
                "attributeid__c": "a09f200000qTjT3AAK",
                "objectid__c": "01tf2000007bEs1AAE",
                "$$AttributeDefinitionStart$$": null
              }
            ]
          },
          "lineNumber": null,
          "productHierarchyPath": "01tf2000007bEs1AAE",
          "groupMaxQuantity": 99999,
          "groupMinQuantity": 0,
          "maxQuantity": 99999,
          "minQuantity": 0,
          "Quantity": 1,
          "PricebookEntryId": "01uf200000Fkr9lAAB",
          "Product2Id": "01tf2000007bEs1AAE",
          "ProductCode": "iPhone8",
          "Name": "iPhone 8"
        },
        {
          "priceKeys": [
            "01tf2000007fwrWAAQ;;a30f2000002hqx5AAA;a2nf20000010cTOAAY"
          ],
          "vlocity_cmt__JSONAttribute__c": null,
          "Description": "iPhone8 Charger",
          "Id": "01tf2000007fwrWAAQ",
          "lineNumber": null,
          "productHierarchyPath": "01tf2000007fwrWAAQ",
          "groupMaxQuantity": 99999,
          "groupMinQuantity": 0,
          "maxQuantity": 99999,
          "minQuantity": 0,
          "Quantity": 1,
          "PricebookEntryId": "01uf200000FlBdCAAV",
          "Product2Id": "01tf2000007fwrWAAQ",
          "ProductCode": "iPhone8Charger",
          "Name": "iPhone8 Charger"
        }
      ],
      "addtocart": {
        "rest": {
          "params": {
            "offerCode": "iPhone8Promo"
          },
          "link": "v3/catalogs/Mobiles/offers",
          "method": "POST"
        }
      },
      "Code__c": "iPhone8Promo",
      "Name": "iPhone8 Promo",
      "Id": "a30f2000002hqx5AAA"
    }
  }
}'
```

Sample JSON result format:

```
[
  {
    "statusCode": 200,
    "type": "rpc",
    "tid": 14,
    "ref": false,
    "action": "vlocity_cmt.CardCanvasController",
    "method": "doGenericInvoke",
    "result": {
      "totalSize": 1,
      "records": [
        {
          "actions": {
            "addtocart": {
              "rest": {
                "params": {},
                "method": null,
                "link": null
              },
              "remote": {
                "params": {
                  "methodName": "postCartsItems",
                  "items": [
                    {
                      "quantity": 1,
                      "parentId": "802f2000008eMXHAA2",
                      "itemId": "01uf200000FeFfNAAV"
                    }
                  ],
                  "cartId": "801f2000000pgUgAAI",
                  "price": true,
                  "validate": true,
                  "includeAttachment": false,
                  "pagesize": 10,
                  "lastRecordId": null,
                  "query": null
                }
              },
              "client": {
                "params": {}
              }
            },
            "updateitems": {
              "rest": {
                "params": {},
                "method": null,
                "link": null
              },
              "remote": {
                "params": {
                  "methodName": "putCartsItems",
                  "items": [
                    {
                      "itemId": "802f2000008eMXHAA2"
                    }
                  ],
                  "filters": null,
                  "fields": "vlocity_cmt__BillingAccountId__c,vlocity_cmt__ServiceAccountId__c,Quantity,vlocity_cmt__RecurringTotal__c,vlocity_cmt__OneTimeTotal__c,vlocity_cmt__OneTimeManualDiscount__c,vlocity_cmt__RecurringManualDiscount__c,vlocity_cmt__ProvisioningStatus__c,vlocity_cmt__RecurringCharge__c,vlocity_cmt__OneTimeCharge__c,ListPrice,vlocity_cmt__ParentItemId__c,vlocity_cmt__BillingAccountId__r.Name,vlocity_cmt__ServiceAccountId__r.Name,vlocity_cmt__PremisesId__r.Name,vlocity_cmt__InCartQuantityMap__c,vlocity_cmt__EffectiveQuantity__c",
                  "cartId": "801f2000000pgUgAAI",
                  "price": true,
                  "validate": true,
                  "includeAttachment": false,
                  "pagesize": 10,
                  "lastRecordId": null,
                  "query": null
                }
              },
              "client": {
                "params": {}
              }
            },
            "deleteitem": {
              "rest": {
                "params": {},
                "method": null,
                "link": null
              },
              "remote": {
                "params": {
                  "methodName": "deleteCartsItems",
                  "id": "802f2000008eMXHAA2",
                  "filters": null,
                  "fields": "vlocity_cmt__BillingAccountId__c,vlocity_cmt__ServiceAccountId__c,Quantity,vlocity_cmt__RecurringTotal__c,vlocity_cmt__OneTimeTotal__c,vlocity_cmt__OneTimeManualDiscount__c,vlocity_cmt__RecurringManualDiscount__c,vlocity_cmt__ProvisioningStatus__c,vlocity_cmt__RecurringCharge__c,vlocity_cmt__OneTimeCharge__c,ListPrice,vlocity_cmt__ParentItemId__c,vlocity_cmt__BillingAccountId__r.Name,vlocity_cmt__ServiceAccountId__r.Name,vlocity_cmt__PremisesId__r.Name,vlocity_cmt__InCartQuantityMap__c,vlocity_cmt__EffectiveQuantity__c",
                  "cartId": "801f2000000pgUgAAI",
                  "price": true,
                  "validate": true,
                  "includeAttachment": false,
                  "pagesize": 10,
                  "lastRecordId": null,
                  "query": null
                }
              },
              "client": {
                "params": {}
              }
            },
            "configdelete": {
              "rest": {
                "params": {},
                "method": null,
                "link": null
              },
              "remote": {
                "params": {
                  "methodName": "configDeleteItem",
                  "id": "802f2000008eMXHAA2",
                  "cartId": "801f2000000pgUgAAI"
                }
              },
              "client": {
                "params": {}
              }
            },
            "cloneitem": {
              "rest": {
                "params": {},
                "method": null,
                "link": null
              },
              "remote": {
                "params": {
                  "methodName": "cloneItems",
                  "items": [
                    {
                      "itemId": "802f2000008eMXHAA2"
                    }
                  ],
                  "id": "802f2000008eMXHAA2",
                  "cartId": "801f2000000pgUgAAI"
                }
              },
              "client": {
                "params": {}
              }
            },
            "modifyattributes": {
              "rest": {
                "params": {},
                "method": null,
                "link": null
              },
              "remote": {
                "params": {
                  "methodName": "putItemAttributes",
                  "items": [
                    {
                      "itemId": "802f2000008eMXHAA2"
                    }
                  ],
                  "filters": null,
                  "itemId": "802f2000008eMXHAA2",
                  "id": "802f2000008eMXHAA2",
                  "cartId": "801f2000000pgUgAAI"
                }
              },
              "client": {
                "params": {}
              }
            },
            "getpromodetails": {
              "rest": {
                "params": {},
                "method": "GET",
                "link": "/services/apexrest/vlocity_cmt/v2/cpq/carts/801f2000000pgUgAAI/promotions?subaction=promodetails&id=802f2000008eMXHAA2&promotionIds=a2yf2000002jHBBAA2,a2yf2000002jHCOAA2"
              },
              "remote": {
                "params": {
                  "promotionIds": "a2yf2000002jHBBAA2,a2yf2000002jHCOAA2",
                  "id": "802f2000008eMXHAA2",
                  "cartId": "801f2000000pgUgAAI",
                  "methodName": "getPromotionDetails"
                }
              },
              "client": {
                "params": {}
              }
            }
          },
          "displaySequence": -1,
          "Id": {
            "value": "802f2000008eMXHAA2",
            "previousValue": null,
            "originalValue": null,
            "messages": [],
            "label": "Order Product ID",
            "hidden": false,
            "fieldName": "Id",
            "editable": false,
            "dataType": "ID",
            "alternateValues": null,
            "actions": {}
          },
          "Pricebook2Id": "01sf2000001tjPhAAI",
          "Product2Id": "01tf2000007VwnwAAC",
          "ProductCode": "BraviaPowerCable",
          "UnitPrice": {
            "value": 0,
            "previousValue": null,
            "originalValue": null,
            "messages": [],
            "label": "Unit Price",
            "hidden": true,
            "fieldName": "UnitPrice",
            "editable": false,
            "dataType": "CURRENCY",
            "alternateValues": null,
            "actions": {}
          },
          "Name": "BraviaPowerCable",
          "vlocity_cmt__RecurringPrice__c": 0,
          "IsActive": true,
          "Product2": {
            "attributes": {
              "type": "Product2",
              "url": "/services/data/v43.0/sobjects/Product2/01tf2000007VwnwAAC"
            },
            "Name": "BraviaPowerCable",
            "vlocity_cmt__IsConfigurable__c": false,
            "vlocity_cmt__Type__c": "None",
            "vlocity_cmt__SubType__c": "None",
            "Id": "01tf2000007VwnwAAC",
            "vlocity_cmt__JSONAttribute__c": null
          },
          "CurrencyCode": "USD",
          "productId": "01tf2000007VwnwAAC",
          "defaultQuantity": 1,
          "minQuantity": 1,
          "maxQuantity": 3,
          "groupMinQuantity": 0,
          "groupMaxQuantity": 99999,
          "sequenceNumber": 1,
          "productChildItemDefinition": {
            "attributes": {
              "type": "vlocity_cmt__ProductChildItem__c",
              "url": "/services/data/v43.0/sobjects/vlocity_cmt__ProductChildItem__c/a2tf2000001plQ8AAI"
            },
            "Id": "a2tf2000001plQ8AAI",
            "Name": "Root PCI",
            "vlocity_cmt__IsVirtualItem__c": false,
            "vlocity_cmt__Quantity__c": 1,
            "vlocity_cmt__MaxQuantity__c": 99999,
            "vlocity_cmt__MinQuantity__c": 0,
            "vlocity_cmt__MaximumChildItemQuantity__c": 99999,
            "vlocity_cmt__MinimumChildItemQuantity__c": 0,
            "vlocity_cmt__IsOverride__c": false,
            "vlocity_cmt__ParentProductId__c": "01tf2000007VwnwAAC",
            "vlocity_cmt__ChildLineNumber__c": "1",
            "vlocity_cmt__SeqNumber__c": 1,
            "vlocity_cmt__CollapseHierarchy__c": false,
            "vlocity_cmt__IsRootProductChildItem__c": true,
            "vlocity_cmt__ParentProductId__r": {
              "attributes": {
                "type": "Product2",
                "url": "/services/data/v43.0/sobjects/Product2/01tf2000007VwnwAAC"
              },
              "Name": "BraviaPowerCable",
              "Id": "01tf2000007VwnwAAC"
            }
          },
          "productHierarchyPath": "01tf2000007VwnwAAC",
          "name": "BraviaPowerCable",
          "isVirtualItem": false,
          "provisioningStatus": "New",
          "hasChildren": false,
          "itemType": "lineItem",
          "vlocity_cmt__EffectiveQuantity__c": {
            "value": 1,
            "previousValue": null,
            "originalValue": null,
            "messages": [],
            "label": "Effective Quantity",
            "hidden": false,
            "fieldName": "vlocity_cmt__EffectiveQuantity__c",
            "editable": true,
            "dataType": "DOUBLE",
            "alternateValues": null,
            "actions": {}
          },
          "vlocity_cmt__ServiceAccountId__c": {
            "value": "001f200001ZfaaDAAR",
            "previousValue": null,
            "originalValue": null,
            "messages": [],
            "label": "Service Account",
            "hidden": false,
            "fieldName": "vlocity_cmt__ServiceAccountId__c",
            "editable": true,
            "dataType": "REFERENCE",
            "alternateValues": null,
            "actions": {
              "availablesites": {
                "rest": {
                  "params": {},
                  "method": null,
                  "link": null
                },
                "remote": {
                  "params": {
                    "methodName": "getAvailableSites",
                    "lookupField": "vlocity_cmt__ServiceAccountId__c",
                    "id": "802f2000008eMXHAA2",
                    "cartId": "801f2000000pgUgAAI"
                  }
                },
                "client": {
                  "records": [],
                  "params": {}
                }
              }
            }
          },
          "vlocity_cmt__BillingAccountId__c": {
            "value": "001f200001ZfaaDAAR",
            "previousValue": null,
            "originalValue": null,
            "messages": [],
            "label": "Billing Account",
            "hidden": false,
            "fieldName": "vlocity_cmt__BillingAccountId__c",
            "editable": true,
            "dataType": "REFERENCE",
            "alternateValues": null,
            "actions": {
              "availablesites": {
                "rest": {
                  "params": {},
                  "method": null,
                  "link": null
                },
                "remote": {
                  "params": {
                    "methodName": "getAvailableSites",
                    "lookupField": "vlocity_cmt__BillingAccountId__c",
                    "id": "802f2000008eMXHAA2",
                    "cartId": "801f2000000pgUgAAI"
                  }
                },
                "client": {
                  "records": [],
                  "params": {}
                }
              }
            }
          },
          "ListPrice": {
            "value": 0,
            "previousValue": null,
            "originalValue": null,
            "messages": [],
            "label": "List Price",
            "hidden": true,
            "fieldName": "ListPrice",
            "editable": false,
            "dataType": "CURRENCY",
            "alternateValues": null,
            "actions": {}
          },
          "vlocity_cmt__OneTimeCharge__c": {
            "value": 0,
            "previousValue": null,
            "originalValue": null,
            "messages": [],
            "label": "One Time Charge",
            "hidden": true,
            "fieldName": "vlocity_cmt__OneTimeCharge__c",
            "editable": false,
            "dataType": "CURRENCY",
            "alternateValues": {},
            "actions": {
              "adjustmentcodes": {
                "rest": {
                  "params": {},
                  "method": null,
                  "link": null
                },
                "remote": {
                  "params": {
                    "methodName": "getListsOfValues",
                    "PricingVariableCode": "OT_STD_PRC",
                    "fields": "vlocity_cmt__OneTimeCharge__c",
                    "id": "802f2000008eMXHAA2",
                    "cartId": "801f2000000pgUgAAI",
                    "listkeys": "AdjustmentCodes"
                  }
                },
                "client": {
                  "records": [],
                  "params": {}
                }
              },
              "applyadjustment": {
                "rest": {
                  "params": {},
                  "method": null,
                  "link": null
                },
                "remote": {
                  "params": {
                    "methodName": "applyAdjustment",
                    "adjustments": [
                      {
                        "PricingVariableCode": "OT_STD_PRC",
                        "AdjustmentCode": "",
                        "AdjustmentValue": 0,
                        "AdjustmentMethod": "Percent",
                        "DetailType": "ADJUSTMENT",
                        "Field": "vlocity_cmt__OneTimeCharge__c"
                      }
                    ],
                    "id": "802f2000008eMXHAA2",
                    "cartId": "801f2000000pgUgAAI"
                  }
                },
                "client": {
                  "records": [],
                  "params": {}
                }
              },
              "pricedetail": {
                "rest": {
                  "params": {},
                  "method": null,
                  "link": null
                },
                "remote": {
                  "params": {
                    "methodName": "getPriceDetail",
                    "fields": "vlocity_cmt__OneTimeCharge__c",
                    "id": "802f2000008eMXHAA2",
                    "cartId": "801f2000000pgUgAAI"
                  }
                },
                "client": {
                  "records": [],
                  "params": {}
                }
              }
            }
          },
          "vlocity_cmt__RecurringCharge__c": {
            "value": 0,
            "previousValue": null,
            "originalValue": null,
            "messages": [],
            "label": "Recurring Charge",
            "hidden": true,
            "fieldName": "vlocity_cmt__RecurringCharge__c",
            "editable": false,
            "dataType": "CURRENCY",
            "alternateValues": null,
            "actions": {
              "adjustmentcodes": {
                "rest": {
                  "params": {},
                  "method": null,
                  "link": null
                },
                "remote": {
                  "params": {
                    "methodName": "getListsOfValues",
                    "PricingVariableCode": "REC_MNTH_STD_PRC",
                    "fields": "vlocity_cmt__RecurringCharge__c",
                    "id": "802f2000008eMXHAA2",
                    "cartId": "801f2000000pgUgAAI",
                    "listkeys": "AdjustmentCodes"
                  }
                },
                "client": {
                  "records": [],
                  "params": {}
                }
              },
              "applyadjustment": {
                "rest": {
                  "params": {},
                  "method": null,
                  "link": null
                },
                "remote": {
                  "params": {
                    "methodName": "applyAdjustment",
                    "adjustments": [
                      {
                        "PricingVariableCode": "REC_MNTH_STD_PRC",
                        "AdjustmentCode": "",
                        "AdjustmentValue": 0,
                        "AdjustmentMethod": "Percent",
                        "DetailType": "ADJUSTMENT",
                        "Field": "vlocity_cmt__RecurringCharge__c"
                      }
                    ],
                    "id": "802f2000008eMXHAA2",
                    "cartId": "801f2000000pgUgAAI"
                  }
                },
                "client": {
                  "records": [],
                  "params": {}
                }
              },
              "pricedetail": {
                "rest": {
                  "params": {},
                  "method": null,
                  "link": null
                },
                "remote": {
                  "params": {
                    "methodName": "getPriceDetail",
                    "fields": "vlocity_cmt__RecurringCharge__c",
                    "id": "802f2000008eMXHAA2",
                    "cartId": "801f2000000pgUgAAI"
                  }
                },
                "client": {
                  "records": [],
                  "params": {}
                }
              }
            }
          },
          "vlocity_cmt__ProvisioningStatus__c": {
            "value": "New",
            "previousValue": null,
            "originalValue": null,
            "messages": [],
            "label": "Provisioning Status",
            "hidden": true,
            "fieldName": "vlocity_cmt__ProvisioningStatus__c",
            "editable": false,
            "dataType": "STRING",
            "alternateValues": null,
            "actions": {}
          },
          "vlocity_cmt__RecurringManualDiscount__c": {
            "value": 0,
            "previousValue": null,
            "originalValue": null,
            "messages": [],
            "label": "Recurring Manual Discount",
            "hidden": false,
            "fieldName": "vlocity_cmt__RecurringManualDiscount__c",
            "editable": true,
            "dataType": "PERCENT",
            "alternateValues": null,
            "actions": {}
          },
          "vlocity_cmt__OneTimeManualDiscount__c": {
            "value": 0,
            "previousValue": null,
            "originalValue": null,
            "messages": [],
            "label": "One Time Manual Discount",
            "hidden": false,
            "fieldName": "vlocity_cmt__OneTimeManualDiscount__c",
            "editable": true,
            "dataType": "PERCENT",
            "alternateValues": null,
            "actions": {
              "adjustmentcodes": {
                "rest": {
                  "params": {},
                  "method": null,
                  "link": null
                },
                "remote": {
                  "params": {
                    "methodName": "getListsOfValues",
                    "PricingVariableCode": "OT_STD_PRC_DISC_PCT_MAN",
                    "fields": "vlocity_cmt__OneTimeManualDiscount__c",
                    "id": "802f2000008eMXHAA2",
                    "cartId": "801f2000000pgUgAAI",
                    "listkeys": "AdjustmentCodes"
                  }
                },
                "client": {
                  "records": [],
                  "params": {}
                }
              },
              "applyadjustment": {
                "rest": {
                  "params": {},
                  "method": null,
                  "link": null
                },
                "remote": {
                  "params": {
                    "methodName": "applyAdjustment",
                    "adjustments": [
                      {
                        "PricingVariableCode": "OT_STD_PRC_DISC_PCT_MAN",
                        "AdjustmentCode": "",
                        "AdjustmentValue": 0,
                        "AdjustmentMethod": "Percent",
                        "DetailType": "ADJUSTMENT",
                        "Field": "vlocity_cmt__OneTimeManualDiscount__c"
                      }
                    ],
                    "id": "802f2000008eMXHAA2",
                    "cartId": "801f2000000pgUgAAI"
                  }
                },
                "client": {
                  "records": [],
                  "params": {}
                }
              },
              "pricedetail": {
                "rest": {
                  "params": {},
                  "method": null,
                  "link": null
                },
                "remote": {
                  "params": {
                    "methodName": "getPriceDetail",
                    "fields": "vlocity_cmt__OneTimeManualDiscount__c",
                    "id": "802f2000008eMXHAA2",
                    "cartId": "801f2000000pgUgAAI"
                  }
                },
                "client": {
                  "records": [],
                  "params": {}
                }
              }
            }
          },
          "vlocity_cmt__OneTimeTotal__c": {
            "value": 0,
            "previousValue": null,
            "originalValue": null,
            "messages": [],
            "label": "One Time Total",
            "hidden": false,
            "fieldName": "vlocity_cmt__OneTimeTotal__c",
            "editable": false,
            "dataType": "CURRENCY",
            "alternateValues": null,
            "actions": {
              "adjustmentcodes": {
                "rest": {
                  "params": {},
                  "method": null,
                  "link": null
                },
                "remote": {
                  "params": {
                    "methodName": "getListsOfValues",
                    "PricingVariableCode": "OT_STD_PRC_TOTAL",
                    "fields": "vlocity_cmt__OneTimeTotal__c",
                    "id": "802f2000008eMXHAA2",
                    "cartId": "801f2000000pgUgAAI",
                    "listkeys": "AdjustmentCodes"
                  }
                },
                "client": {
                  "records": [],
                  "params": {}
                }
              },
              "applyadjustment": {
                "rest": {
                  "params": {},
                  "method": null,
                  "link": null
                },
                "remote": {
                  "params": {
                    "methodName": "applyAdjustment",
                    "adjustments": [
                      {
                        "PricingVariableCode": "OT_STD_PRC_TOTAL",
                        "AdjustmentCode": "",
                        "AdjustmentValue": 0,
                        "AdjustmentMethod": "Percent",
                        "DetailType": "ADJUSTMENT",
                        "Field": "vlocity_cmt__OneTimeTotal__c"
                      }
                    ],
                    "id": "802f2000008eMXHAA2",
                    "cartId": "801f2000000pgUgAAI"
                  }
                },
                "client": {
                  "records": [],
                  "params": {}
                }
              },
              "pricedetail": {
                "rest": {
                  "params": {},
                  "method": null,
                  "link": null
                },
                "remote": {
                  "params": {
                    "methodName": "getPriceDetail",
                    "fields": "vlocity_cmt__OneTimeTotal__c",
                    "id": "802f2000008eMXHAA2",
                    "cartId": "801f2000000pgUgAAI"
                  }
                },
                "client": {
                  "records": [],
                  "params": {}
                }
              }
            }
          },
          "vlocity_cmt__RecurringTotal__c": {
            "value": 0,
            "previousValue": null,
            "originalValue": null,
            "messages": [],
            "label": "Recurring Total",
            "hidden": false,
            "fieldName": "vlocity_cmt__RecurringTotal__c",
            "editable": false,
            "dataType": "CURRENCY",
            "alternateValues": null,
            "actions": {
              "adjustmentcodes": {
                "rest": {
                  "params": {},
                  "method": null,
                  "link": null
                },
                "remote": {
                  "params": {
                    "methodName": "getListsOfValues",
                    "PricingVariableCode": "REC_MNTH_STD_PRC_TOTAL",
                    "fields": "vlocity_cmt__RecurringTotal__c",
                    "id": "802f2000008eMXHAA2",
                    "cartId": "801f2000000pgUgAAI",
                    "listkeys": "AdjustmentCodes"
                  }
                },
                "client": {
                  "records": [],
                  "params": {}
                }
              },
              "applyadjustment": {
                "rest": {
                  "params": {},
                  "method": null,
                  "link": null
                },
                "remote": {
                  "params": {
                    "methodName": "applyAdjustment",
                    "adjustments": [
                      {
                        "PricingVariableCode": "REC_MNTH_STD_PRC_TOTAL",
                        "AdjustmentCode": "",
                        "AdjustmentValue": 0,
                        "AdjustmentMethod": "Percent",
                        "DetailType": "ADJUSTMENT",
                        "Field": "vlocity_cmt__RecurringTotal__c"
                      }
                    ],
                    "id": "802f2000008eMXHAA2",
                    "cartId": "801f2000000pgUgAAI"
                  }
                },
                "client": {
                  "records": [],
                  "params": {}
                }
              },
              "pricedetail": {
                "rest": {
                  "params": {},
                  "method": null,
                  "link": null
                },
                "remote": {
                  "params": {
                    "methodName": "getPriceDetail",
                    "fields": "vlocity_cmt__RecurringTotal__c",
                    "id": "802f2000008eMXHAA2",
                    "cartId": "801f2000000pgUgAAI"
                  }
                },
                "client": {
                  "records": [],
                  "params": {}
                }
              }
            }
          },
          "Quantity": {
            "value": 1,
            "previousValue": null,
            "originalValue": null,
            "messages": [],
            "label": "Quantity",
            "hidden": false,
            "fieldName": "Quantity",
            "editable": true,
            "dataType": "DOUBLE",
            "alternateValues": null,
            "actions": {}
          },
          "vlocity_cmt__LineNumber__c": {
            "value": "0006",
            "previousValue": null,
            "originalValue": null,
            "messages": [],
            "label": "LineNumber",
            "hidden": true,
            "fieldName": "vlocity_cmt__LineNumber__c",
            "editable": false,
            "dataType": "STRING",
            "alternateValues": null,
            "actions": {}
          },
          "vlocity_cmt__Action__c": {
            "value": "Add",
            "previousValue": null,
            "originalValue": null,
            "messages": [],
            "label": "Action",
            "hidden": false,
            "fieldName": "vlocity_cmt__Action__c",
            "editable": true,
            "dataType": "PICKLIST",
            "alternateValues": null,
            "actions": {}
          },
          "PricebookEntryId": {
            "value": "01uf200000FeFfNAAV",
            "previousValue": null,
            "originalValue": null,
            "messages": [],
            "label": "Price Book Entry ID",
            "hidden": false,
            "fieldName": "PricebookEntryId",
            "editable": false,
            "dataType": "REFERENCE",
            "alternateValues": null,
            "actions": {}
          },
          "vlocity_cmt__OneTimeCalculatedPrice__c": {
            "value": 0,
            "previousValue": null,
            "originalValue": null,
            "messages": [],
            "label": "One Time Calculated Price",
            "hidden": true,
            "fieldName": "vlocity_cmt__OneTimeCalculatedPrice__c",
            "editable": false,
            "dataType": "CURRENCY",
            "alternateValues": null,
            "actions": {
              "adjustmentcodes": {
                "rest": {
                  "params": {},
                  "method": null,
                  "link": null
                },
                "remote": {
                  "params": {
                    "methodName": "getListsOfValues",
                    "PricingVariableCode": "OT_STD_PRC_CALC",
                    "fields": "vlocity_cmt__OneTimeCalculatedPrice__c",
                    "id": "802f2000008eMXHAA2",
                    "cartId": "801f2000000pgUgAAI",
                    "listkeys": "AdjustmentCodes"
                  }
                },
                "client": {
                  "records": [],
                  "params": {}
                }
              },
              "applyadjustment": {
                "rest": {
                  "params": {},
                  "method": null,
                  "link": null
                },
                "remote": {
                  "params": {
                    "methodName": "applyAdjustment",
                    "adjustments": [
                      {
                        "PricingVariableCode": "OT_STD_PRC_CALC",
                        "AdjustmentCode": "",
                        "AdjustmentValue": 0,
                        "AdjustmentMethod": "Percent",
                        "DetailType": "ADJUSTMENT",
                        "Field": "vlocity_cmt__OneTimeCalculatedPrice__c"
                      }
                    ],
                    "id": "802f2000008eMXHAA2",
                    "cartId": "801f2000000pgUgAAI"
                  }
                },
                "client": {
                  "records": [],
                  "params": {}
                }
              },
              "pricedetail": {
                "rest": {
                  "params": {},
                  "method": null,
                  "link": null
                },
                "remote": {
                  "params": {
                    "methodName": "getPriceDetail",
                    "fields": "vlocity_cmt__OneTimeCalculatedPrice__c",
                    "id": "802f2000008eMXHAA2",
                    "cartId": "801f2000000pgUgAAI"
                  }
                },
                "client": {
                  "records": [],
                  "params": {}
                }
              }
            }
          },
          "vlocity_cmt__RootItemId__c": {
            "value": "802f2000008eMXHAA2",
            "previousValue": null,
            "originalValue": null,
            "messages": [],
            "label": "RootItemId",
            "hidden": true,
            "fieldName": "vlocity_cmt__RootItemId__c",
            "editable": false,
            "dataType": "STRING",
            "alternateValues": null,
            "actions": {}
          },
          "vlocity_cmt__ProductHierarchyPath__c": {
            "value": "01tf2000007VwnwAAC",
            "previousValue": null,
            "originalValue": null,
            "messages": [],
            "label": "Product Hierarchy Path",
            "hidden": true,
            "fieldName": "vlocity_cmt__ProductHierarchyPath__c",
            "editable": false,
            "dataType": "STRING",
            "alternateValues": null,
            "actions": {}
          },
          "vlocity_cmt__RecurringCalculatedPrice__c": {
            "value": 0,
            "previousValue": null,
            "originalValue": null,
            "messages": [],
            "label": "Recurring Calculated Price",
            "hidden": true,
            "fieldName": "vlocity_cmt__RecurringCalculatedPrice__c",
            "editable": false,
            "dataType": "CURRENCY",
            "alternateValues": null,
            "actions": {
              "adjustmentcodes": {
                "rest": {
                  "params": {},
                  "method": null,
                  "link": null
                },
                "remote": {
                  "params": {
                    "methodName": "getListsOfValues",
                    "PricingVariableCode": "REC_MNTH_STD_PRC_CALC",
                    "fields": "vlocity_cmt__RecurringCalculatedPrice__c",
                    "id": "802f2000008eMXHAA2",
                    "cartId": "801f2000000pgUgAAI",
                    "listkeys": "AdjustmentCodes"
                  }
                },
                "client": {
                  "records": [],
                  "params": {}
                }
              },
              "applyadjustment": {
                "rest": {
                  "params": {},
                  "method": null,
                  "link": null
                },
                "remote": {
                  "params": {
                    "methodName": "applyAdjustment",
                    "adjustments": [
                      {
                        "PricingVariableCode": "REC_MNTH_STD_PRC_CALC",
                        "AdjustmentCode": "",
                        "AdjustmentValue": 0,
                        "AdjustmentMethod": "Percent",
                        "DetailType": "ADJUSTMENT",
                        "Field": "vlocity_cmt__RecurringCalculatedPrice__c"
                      }
                    ],
                    "id": "802f2000008eMXHAA2",
                    "cartId": "801f2000000pgUgAAI"
                  }
                },
                "client": {
                  "records": [],
                  "params": {}
                }
              },
              "pricedetail": {
                "rest": {
                  "params": {},
                  "method": null,
                  "link": null
                },
                "remote": {
                  "params": {
                    "methodName": "getPriceDetail",
                    "fields": "vlocity_cmt__RecurringCalculatedPrice__c",
                    "id": "802f2000008eMXHAA2",
                    "cartId": "801f2000000pgUgAAI"
                  }
                },
                "client": {
                  "records": [],
                  "params": {}
                }
              }
            }
          },
          "vlocity_cmt__CurrencyPaymentMode__c": {
            "value": "Currency",
            "previousValue": null,
            "originalValue": null,
            "messages": [],
            "label": "Currency Payment Mode",
            "hidden": true,
            "fieldName": "vlocity_cmt__CurrencyPaymentMode__c",
            "editable": true,
            "dataType": "PICKLIST",
            "alternateValues": null,
            "actions": {}
          },
          "vlocity_cmt__ServiceAccountId__r": {
            "attributes": {
              "type": "Account",
              "url": "/services/data/v43.0/sobjects/Account/001f200001ZfaaDAAR"
            },
            "Name": "Test Account",
            "Id": "001f200001ZfaaDAAR",
            "RecordTypeId": "012f2000000sJ51AAE"
          },
          "vlocity_cmt__BillingAccountId__r": {
            "attributes": {
              "type": "Account",
              "url": "/services/data/v43.0/sobjects/Account/001f200001ZfaaDAAR"
            },
            "Name": "Test Account",
            "Id": "001f200001ZfaaDAAR",
            "RecordTypeId": "012f2000000sJ51AAE"
          },
          "PricebookEntry": {
            "attributes": {
              "type": "PricebookEntry",
              "url": "/services/data/v43.0/sobjects/PricebookEntry/01uf200000FeFfNAAV"
            },
            "Product2Id": "01tf2000007VwnwAAC",
            "Pricebook2Id": "01sf2000001tjPhAAI",
            "Id": "01uf200000FeFfNAAV",
            "Product2": {
              "attributes": {
                "type": "Product2",
                "url": "/services/data/v43.0/sobjects/Product2/01tf2000007VwnwAAC"
              },
              "Name": "BraviaPowerCable",
              "ProductCode": "BraviaPowerCable",
              "Id": "01tf2000007VwnwAAC",
              "vlocity_cmt__Type__c": "None",
              "vlocity_cmt__IsConfigurable__c": false
            }
          },
          "productCategories": {
            "totalSize": 0
          },
          "promotions": {
            "totalSize": 2,
            "records": [
              {
                "actions": {
                  "getpromodetails": {
                    "rest": {
                      "params": {},
                      "method": "GET",
                      "link": "/services/apexrest/vlocity_cmt/v2/cpq/carts/801f2000000pgUgAAI/promotions?subaction=promodetails&id=802f2000008eMXHAA2&promotionIds=a2yf2000002jHBBAA2"
                    },
                    "remote": {
                      "params": {
                        "promotionIds": "a2yf2000002jHBBAA2",
                        "id": "802f2000008eMXHAA2",
                        "cartId": "801f2000000pgUgAAI",
                        "methodName": "getPromotionDetails"
                      }
                    },
                    "client": {
                      "params": {}
                    }
                  }
                },
                "displaySequence": -1,
                "Id": "a2yf2000002jHBBAA2",
                "Name": "PowerCablePromo",
                "Sequence": 1,
                "Action": "Add"
              },
              {
                "actions": {
                  "getpromodetails": {
                    "rest": {
                      "params": {},
                      "method": "GET",
                      "link": "/services/apexrest/vlocity_cmt/v2/cpq/carts/801f2000000pgUgAAI/promotions?subaction=promodetails&id=802f2000008eMXHAA2&promotionIds=a2yf2000002jHCOAA2"
                    },
                    "remote": {
                      "params": {
                        "promotionIds": "a2yf2000002jHCOAA2",
                        "id": "802f2000008eMXHAA2",
                        "cartId": "801f2000000pgUgAAI",
                        "methodName": "getPromotionDetails"
                      }
                    },
                    "client": {
                      "params": {}
                    }
                  }
                },
                "displaySequence": -1,
                "Id": "a2yf2000002jHCOAA2",
                "Name": "Cable Promo",
                "Sequence": 2,
                "Action": "Add"
              }
            ]
          }
        }
      ]
    }
  }
]
```

Sample offer details format:

```
Map <String, Object> input = new Map <String, Object> {
 'contextRawObject' => 'RAW OBJECT FROM ',
 'BundleParserType' => 'OfferDetails'
};
vlocity_cmt.VOIInvoker.invokeMethod('BundleContext', 'parserContextInput', input, output, options);
Map <String, Object> bundleKeyGenObject = (Map <String, Object>) output.get('ContextValue');
```

## Output

ContextValue: An optimized Map<String, Object> representation of the contextString input for generating a bundle context key