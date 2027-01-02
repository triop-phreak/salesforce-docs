---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0336d9d131991b3bea19239afd50f612ae3b001958f98fa82a8884828a41f901
title: Get List of Products
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/standard_cart/std_comms-get-list-of-products.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/std_comms-get-list-of-products.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d10180962f2ab6e09870aacf2eca6031cc2f38688234c3a0db221dbf7963b8af
products:
  - Industry Solutions
---
# Get List of Products

The `getCartsProducts` API provides a flexible and efficient way to retrieve a tailored list of products for a specific cart, based on the cart's Price List and business context. It supports advanced filtering, pagination, localization, and the inclusion of product attachments.

**Key Parameters:**

- **Pagination Controls**: `pagesize` and `offsetSize` work together to navigate large catalogs efficiently, while `lastRecordId` enables cursor-based pagination for better performance.
- **Filtering Options**: `query`, `attributes`, `filters`, and `category` allow for precise product selection based on text search, attribute values, field values, and product categories.
- **Response Customization**: `includeIneligible`, `includeAttachments`, `includeAttributes`, and `fields` let you control what data is included in the response.
- **Performance Optimization**: `maxRecords` and `eaCacheKey` enable efficient caching for faster repeated queries.
- **Business Rules**: `eaCheck` and `filterByPriceListOnly` apply eligibility rules and price list restrictions to the returned products.

**Caching Enhancement:**

- Optimized caching is available using `maxRecords` (max 1000) and `eaCacheKey` parameters, improving response times for recurring queries.
- Both parameters must be present to enable caching.

This API supports the guest user enhancements that Salesforce introduced with the Winter ‘21 release. To encrypt and decrypt data for guest users, use the `UserSecurity` class with this API. See Guest User Technical Details.

For additional information, ​see UserSecurity Class and CPQ and Digital Commerce Changes for Guest Users.


**note:** - If a Simple Offer Specification is associated with a Simple Product Specification, the API returns the Min, Max, and Default cardinality from the Simple Product Specification.
- This applies only to the response. When adding items to the cart (postCartsItems), the system enforces the stricter cardinality defined in the Simple Offer Specification, even if the response shows different values.
- The `getCartsProducts` API does not support combining filters and query parameters.

## Remote Method

```nolang
getCartsProducts
```

## REST Handler

```nolang
APIProductsCartsCpqV2
```

## Apex Remote Service

```nolang
CpqAppHandler
```


## Apex Remote Input Map

```nolang
{
  "methodName": "getCartsProducts",
  "cartId": "801xx000003HC67",
  "pagesize": 10,
  "offsetSize": 0,
  "filterByPriceListOnly": true,
  "sortBy": "DESC",
  "includeIneligible": true,
  "includeAttachment": false
}
```

- `cartId` can be an Order, Opportunity, or Quote ID.

## REST Handler

```nolang
APIProductsCartsCpqV2
```

## REST Method

```nolang
getProducts
```

## Package

Communication (vlocity_cmt)

## API Parameters and Response Format

For API parameter names and descriptions, see [Cart-Based API Swagger Reference](https://developer.salesforce.com/docs/industries/cme/references/cpq?meta=Summary).


## Resource Information

- **Resource URL:** `/services/apexrest/{namespace}/v2/cpq/carts/{cart_ID}/products`
- **Response Format:** JSON

## Example REST Request

```http
GET /v2/cpq/carts/{cart_ID}/products?query={query}&attributes={attribute_code:value}&lastRecordId={record_ID}&pagesize={n}&includeAttachment={true|false}&category={category}&filters={filters}&includeIneligible={true|false}
```

## Example REST Response

```nolang
{
  "totalSize": 3,
  "messages": [

  ],
  "actions": {
    "nextproducts": {
      "rest": {
        "params": {

        },
        "method": "GET",
        "link": "/services/apexrest/devops001gs0/v2/cpq/carts/801LT00000kkMXhYAM/products?offsetSize=3&maxRecords=50&includeAttachment=false&cartId=801LT00000kkMXhYAM&pagesize=3&includeIneligible=true"
      },
      "remote": {
        "params": {

        }
      },
      "client": {
        "params": {

        }
      }
    }
  },
  "records": [
    {
      "messages": [

      ],
      "actions": {
        "addtocart": {
          "rest": {
            "params": {
              "validate": true,
              "items": [
                {
                  "itemId": "01uLT0000073akTYAQ"
                }
              ],
              "pagesize": 3,
              "cartId": "801LT00000kkMXhYAM",
              "hierarchy": -1,
              "query": null,
              "price": true,
              "includeAttachment": false,
              "lastRecordId": null
            },
            "method": "POST",
            "link": "/services/apexrest/devops001gs0/v2/cpq/carts/801LT00000kkMXhYAM/items"
          },
          "remote": {
            "params": {

            }
          },
          "client": {
            "params": {

            }
          }
        },
        "getproductbyid": {
          "rest": {
            "params": {

            },
            "method": "GET",
            "link": "/services/apexrest/devops001gs0/v2/cpq/carts/801LT00000kkMXhYAM/products?cartId=801LT00000kkMXhYAM&id=01uLT0000073akTYAQ"
          },
          "remote": {
            "params": {

            }
          },
          "client": {
            "params": {
              "methodName": "getCartsProductsById",
              "cartId": "801LT00000kkMXhYAM",
              "id": "01uLT0000073akTYAQ"
            }
          }
        }
      },
      "displaySequence": -1,
      "productCategories": {
        "messages": [

        ],
        "totalSize": 0
      },
      "Product2": {
        "devops001gs0__SubType__c": "None",
        "devops001gs0__Type__c": "None",
        "devops001gs0__GlobalGroupKey__c": "1ecc268f-35be-7ae2-21cd-727b56a4d39e",
        "devops001gs0__IsConfigurable__c": false,
        "Name": "PRODUCT-46223",
        "Id": "01tLT0000093Pr7YAE",
        "attributes": {
          "url": "/services/data/v65.0/sobjects/Product2/01tLT0000093Pr7YAE",
          "type": "Product2"
        },
        "RecordTypeId": "012LT000001fxpRYAQ"
      },
      "productChildItemDefinition": {
        "devops001gs0__ParentProductId__c": "01tLT0000093Pr7YAE",
        "Name": "Root PCI",
        "devops001gs0__ParentProductId__r": {
          "devops001gs0__ProductSpecId__c": null,
          "Id": "01tLT0000093Pr7YAE",
          "Name": "PRODUCT-46223",
          "devops001gs0__GlobalGroupKey__c": "1ecc268f-35be-7ae2-21cd-727b56a4d39e"
        },
        "devops001gs0__MinQuantity__c": 0,
        "devops001gs0__MaxQuantity__c": 99999,
        "devops001gs0__MinimumChildItemQuantity__c": 0,
        "devops001gs0__MaximumChildItemQuantity__c": 99999,
        "devops001gs0__Quantity__c": 1,
        "devops001gs0__SeqNumber__c": 1,
        "devops001gs0__ChildLineNumber__c": "1.0",
        "devops001gs0__IsRootProductChildItem__c": true,
        "devops001gs0__IsOverride__c": false,
        "Id": "a41LT0000006TQjYAM",
        "devops001gs0__CollapseHierarchy__c": false,
        "devops001gs0__IsVirtualItem__c": false
      },
      "devops001gs0__RecurringPrice__c": {
        "label": "Recurring Price",
        "value": 277.37
      },
      "UnitPrice": {
        "label": "List Price",
        "value": 3472.87
      },
      "IsActive": {
        "label": "Active",
        "value": true
      },
      "Name": {
        "label": "Product Name",
        "value": "PRODUCT-46223"
      },
      "ProductCode": {
        "label": "Product Code",
        "value": "CODE-88388"
      },
      "Product2Id": {
        "label": "Product ID",
        "value": "01tLT0000093Pr7YAE"
      },
      "Pricebook2Id": {
        "label": "Price Book ID",
        "value": "01sLT000002oxi5YAA"
      },
      "Id": {
        "label": "Price Book Entry ID",
        "value": "01uLT0000073akTYAQ"
      },
      "defaultQuantity": 1,
      "minQuantity": 0,
      "maxQuantity": 99999,
      "groupMinQuantity": 0,
      "groupMaxQuantity": 99999,
      "sequenceNumber": 1,
      "productChildItemId": "a41LT0000006TQjYAM",
      "productHierarchyPath": "01tLT0000093Pr7YAE",
      "productId": "01tLT0000093Pr7YAE",
      "name": "PRODUCT-46223",
      "isVirtualItem": false,
      "hasChildren": false,
      "itemType": "childProduct",
      "SellingPeriod": "Present",
      "CurrencyCode": "USD",
      "category": "Qualified"
    },
    {
      "messages": [

      ],
      "actions": {
        "addtocart": {
          "rest": {
            "params": {
              "validate": true,
              "items": [
                {
                  "itemId": "01uLT0000073aHRYAY"
                }
              ],
              "pagesize": 3,
              "cartId": "801LT00000kkMXhYAM",
              "hierarchy": -1,
              "query": null,
              "price": true,
              "includeAttachment": false,
              "lastRecordId": null
            },
            "method": "POST",
            "link": "/services/apexrest/devops001gs0/v2/cpq/carts/801LT00000kkMXhYAM/items"
          },
          "remote": {
            "params": {

            }
          },
          "client": {
            "params": {

            }
          }
        },
        "getproductbyid": {
          "rest": {
            "params": {

            },
            "method": "GET",
            "link": "/services/apexrest/devops001gs0/v2/cpq/carts/801LT00000kkMXhYAM/products?cartId=801LT00000kkMXhYAM&id=01uLT0000073aHRYAY"
          },
          "remote": {
            "params": {

            }
          },
          "client": {
            "params": {
              "methodName": "getCartsProductsById",
              "cartId": "801LT00000kkMXhYAM",
              "id": "01uLT0000073aHRYAY"
            }
          }
        }
      },
      "displaySequence": -1,
      "productCategories": {
        "messages": [

        ],
        "totalSize": 0
      },
      "Product2": {
        "devops001gs0__SubType__c": "None",
        "devops001gs0__Type__c": "None",
        "devops001gs0__GlobalGroupKey__c": "7c64c300-0295-585f-1e4e-188048321ca9",
        "devops001gs0__IsConfigurable__c": false,
        "Name": "PRODUCT-51821",
        "Id": "01tLT0000093PazYAE",
        "attributes": {
          "url": "/services/data/v65.0/sobjects/Product2/01tLT0000093PazYAE",
          "type": "Product2"
        },
        "RecordTypeId": "012LT000001fxpRYAQ"
      },
      "productChildItemDefinition": {
        "devops001gs0__ParentProductId__c": "01tLT0000093PazYAE",
        "Name": "Root PCI",
        "devops001gs0__ParentProductId__r": {
          "devops001gs0__ProductSpecId__c": null,
          "Id": "01tLT0000093PazYAE",
          "Name": "PRODUCT-51821",
          "devops001gs0__GlobalGroupKey__c": "7c64c300-0295-585f-1e4e-188048321ca9"
        },
        "devops001gs0__MinQuantity__c": 0,
        "devops001gs0__MaxQuantity__c": 99999,
        "devops001gs0__MinimumChildItemQuantity__c": 0,
        "devops001gs0__MaximumChildItemQuantity__c": 99999,
        "devops001gs0__Quantity__c": 1,
        "devops001gs0__SeqNumber__c": 1,
        "devops001gs0__ChildLineNumber__c": "1.0",
        "devops001gs0__IsRootProductChildItem__c": true,
        "devops001gs0__IsOverride__c": false,
        "Id": "a41LT0000006TAbYAM",
        "devops001gs0__CollapseHierarchy__c": false,
        "devops001gs0__IsVirtualItem__c": false
      },
      "devops001gs0__RecurringPrice__c": {
        "label": "Recurring Price",
        "value": 879.39
      },
      "UnitPrice": {
        "label": "List Price",
        "value": 2544.15
      },
      "IsActive": {
        "label": "Active",
        "value": true
      },
      "Name": {
        "label": "Product Name",
        "value": "PRODUCT-51821"
      },
      "ProductCode": {
        "label": "Product Code",
        "value": "CODE-41677"
      },
      "Product2Id": {
        "label": "Product ID",
        "value": "01tLT0000093PazYAE"
      },
      "Pricebook2Id": {
        "label": "Price Book ID",
        "value": "01sLT000002oxi5YAA"
      },
      "Id": {
        "label": "Price Book Entry ID",
        "value": "01uLT0000073aHRYAY"
      },
      "defaultQuantity": 1,
      "minQuantity": 0,
      "maxQuantity": 99999,
      "groupMinQuantity": 0,
      "groupMaxQuantity": 99999,
      "sequenceNumber": 1,
      "productChildItemId": "a41LT0000006TAbYAM",
      "productHierarchyPath": "01tLT0000093PazYAE",
      "productId": "01tLT0000093PazYAE",
      "name": "PRODUCT-51821",
      "isVirtualItem": false,
      "hasChildren": false,
      "itemType": "childProduct",
      "SellingPeriod": "Present",
      "CurrencyCode": "USD",
      "category": "Qualified"
    },
    {
      "messages": [

      ],
      "actions": {
        "addtocart": {
          "rest": {
            "params": {
              "validate": true,
              "items": [
                {
                  "itemId": "01uLT0000073bNBYAY"
                }
              ],
              "pagesize": 3,
              "cartId": "801LT00000kkMXhYAM",
              "hierarchy": -1,
              "query": null,
              "price": true,
              "includeAttachment": false,
              "lastRecordId": null
            },
            "method": "POST",
            "link": "/services/apexrest/devops001gs0/v2/cpq/carts/801LT00000kkMXhYAM/items"
          },
          "remote": {
            "params": {

            }
          },
          "client": {
            "params": {

            }
          }
        },
        "getproductbyid": {
          "rest": {
            "params": {

            },
            "method": "GET",
            "link": "/services/apexrest/devops001gs0/v2/cpq/carts/801LT00000kkMXhYAM/products?cartId=801LT00000kkMXhYAM&id=01uLT0000073bNBYAY"
          },
          "remote": {
            "params": {

            }
          },
          "client": {
            "params": {
              "methodName": "getCartsProductsById",
              "cartId": "801LT00000kkMXhYAM",
              "id": "01uLT0000073bNBYAY"
            }
          }
        }
      },
      "displaySequence": -1,
      "productCategories": {
        "messages": [

        ],
        "totalSize": 0
      },
      "Product2": {
        "devops001gs0__SubType__c": "None",
        "devops001gs0__Type__c": "None",
        "devops001gs0__GlobalGroupKey__c": "59b61bef-b2a6-9a36-83e9-c2ff42b79642",
        "devops001gs0__IsConfigurable__c": false,
        "Name": "PRODUCT-52047",
        "Id": "01tLT0000093QFJYA2",
        "attributes": {
          "url": "/services/data/v65.0/sobjects/Product2/01tLT0000093QFJYA2",
          "type": "Product2"
        },
        "RecordTypeId": "012LT000001fxpRYAQ"
      },
      "productChildItemDefinition": {
        "devops001gs0__ParentProductId__c": "01tLT0000093QFJYA2",
        "Name": "Root PCI",
        "devops001gs0__ParentProductId__r": {
          "devops001gs0__ProductSpecId__c": null,
          "Id": "01tLT0000093QFJYA2",
          "Name": "PRODUCT-52047",
          "devops001gs0__GlobalGroupKey__c": "59b61bef-b2a6-9a36-83e9-c2ff42b79642"
        },
        "devops001gs0__MinQuantity__c": 0,
        "devops001gs0__MaxQuantity__c": 99999,
        "devops001gs0__MinimumChildItemQuantity__c": 0,
        "devops001gs0__MaximumChildItemQuantity__c": 99999,
        "devops001gs0__Quantity__c": 1,
        "devops001gs0__SeqNumber__c": 1,
        "devops001gs0__ChildLineNumber__c": "1.0",
        "devops001gs0__IsRootProductChildItem__c": true,
        "devops001gs0__IsOverride__c": false,
        "Id": "a41LT0000006TlhYAE",
        "devops001gs0__CollapseHierarchy__c": false,
        "devops001gs0__IsVirtualItem__c": false
      },
      "devops001gs0__RecurringPrice__c": {
        "label": "Recurring Price",
        "value": 148.57
      },
      "UnitPrice": {
        "label": "List Price",
        "value": 1945.33
      },
      "IsActive": {
        "label": "Active",
        "value": true
      },
      "Name": {
        "label": "Product Name",
        "value": "PRODUCT-52047"
      },
      "ProductCode": {
        "label": "Product Code",
        "value": "CODE-45662"
      },
      "Product2Id": {
        "label": "Product ID",
        "value": "01tLT0000093QFJYA2"
      },
      "Pricebook2Id": {
        "label": "Price Book ID",
        "value": "01sLT000002oxi5YAA"
      },
      "Id": {
        "label": "Price Book Entry ID",
        "value": "01uLT0000073bNBYAY"
      },
      "defaultQuantity": 1,
      "minQuantity": 0,
      "maxQuantity": 99999,
      "groupMinQuantity": 0,
      "groupMaxQuantity": 99999,
      "sequenceNumber": 1,
      "productChildItemId": "a41LT0000006TlhYAE",
      "productHierarchyPath": "01tLT0000093QFJYA2",
      "productId": "01tLT0000093QFJYA2",
      "name": "PRODUCT-52047",
      "isVirtualItem": false,
      "hasChildren": false,
      "itemType": "childProduct",
      "SellingPeriod": "Present",
      "CurrencyCode": "USD",
      "category": "Qualified"
    }
  ]
}
```

## Availability and Eligibility Interface

The Availability and Eligibility Interface enhancement transforms the Communications Cloud Standard Get List of Products API into a context-aware product discovery engine. By integrating with `AvailabilityInterface` and `EligibilityInterface`, the API can dynamically filter products based on customer location, existing services, account status, and other contextual factors.

### Key Benefits

- **Context-Aware Filtering**: Automatically filter products based on customer location, account details, and eligibility criteria
- **Improved User Experience**: Present only relevant, actionable product options to customers and sales agents
- **Streamlined Sales Process**: Reduce time spent on non-viable product configurations
- **Flexible Implementation**: Implement custom business logic for availability and eligibility checks
- **Backward Compatible**: Existing API behavior is preserved when context is not provided

The enhanced Get List of Products API processes requests through the following sequence:

1. **Initial Product Fetch**: The API retrieves products from the catalog based on standard query parameters
2. **Availability Filtering** (optional): If availability context is provided, the `AvailabilityInterface` filters products based on location or service availability
3. **Eligibility Filtering** (optional): If eligibility context is provided, the `EligibilityInterface` filters products based on account status, existing services, or business rules
4. **Response**: The API returns the final, contextually filtered product list
