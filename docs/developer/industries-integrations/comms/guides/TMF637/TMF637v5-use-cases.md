---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3fe67701a4035fdfe75fc9c6c993297b56c1183613a1c925aee773292ec85170
title: TMF637 v5 Use Cases
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-integrations/comms/guides/TMF637/TMF637v5-use-cases.md
canonical_url: https://developer.salesforce.com/docs/industries/communications/guide/TMF637v5-use-cases.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1a8a933159f607df5f337c76137cc38fa69542292951b10f9df130056350da19
products:
  - Communications
---
# TMF637 v5 Use Cases

The TMF637 v5 API retrieves product inventory from Asset records and, from Winter '27, updates a limited set of fields on a single product.

You can perform these operations.

- Retrieve a product or a collection of products
- Update the name, description, and product serial number of a product (Winter '27)

**important:** Starting from the Winter '27 release, only the Direct Access option is supported for this API.

## Assumptions

It is assumed that you have completed the following.

- [Enabling Access to Industry APIs](https://help.salesforce.com/s/articleView?id=sf.access_industry_api.htm&type=5)
- The licenses and field permissions listed in [TMF637 v5 Product Inventory Management API](https://developer.salesforce.com/docs/industries/communications/guide/TMF637v5.md) are enabled.

**NOTE:**

- For field mappings and limitations, see [TMF637 v5 Resource Mappings](https://developer.salesforce.com/docs/industries/communications/Resource_mappings/tmf637_v5_resource_mapping.md).
- `productOrderItem` is returned on retrieve (GET by ID) only. List responses omit it.
- For GET extensibility, see [Extensibility for TMF637 v5 Product Inventory Management](https://developer.salesforce.com/docs/industries/communications/Extensibility/TMF637_extensibility.md).

## Use Cases

| I want to<br> <div style="width:230px"></div>                                                                                                   | Request Type<br> <div style="width:150px"></div>    | Example URL<br> <div style="width:190px"></div>                                                                                                                                                                                                 |
| ----------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Retrieve and display details of a particular product.                                                                                           | [GET by ID](#get-by-id)                             | _{{orgendpoint}}/services/data/{{version}}/connect/comms/productinventorymanagement/v5/productinventory/{ID}_<br><br>**NOTE:**<br>For an invalid product ID, you receive HTTP 404.                                                              |
| List the products present in the inventory.                                                                                                     | [GET List](#get-list)                               | _{{orgendpoint}}/services/data/{{version}}/connect/comms/productinventorymanagement/v5/productinventory_                                                                                                                                         |
| List products and return only the requested fields.                                                                                             | [GET List with Fields](#get-list-with-fields)       | _{{orgendpoint}}/services/data/{{version}}/connect/comms/productinventorymanagement/v5/productinventory?fields=name,description,status_<br><br>**NOTE:**<br>Requested fields are part of the output when they have a value.                   |
| List products that match a filter.                                                                                                              | [GET List with Filters](#get-list-with-filters)     | _{{orgendpoint}}/services/data/{{version}}/connect/comms/productinventorymanagement/v5/productinventory?status=Initial Sale_                                                                                                                     |
| List products, limit the number of records, and start from the page specified by offset.                                                        | [GET with Pagination](#get-with-pagination)         | _{{orgendpoint}}/services/data/{{version}}/connect/comms/productinventorymanagement/v5/productinventory?offset=0&pageLimit=1_                                                                                                                    |
| Update the name, description, and product serial number of a product.                                                                           | [PATCH](#patch)                                     | _{{orgendpoint}}/services/data/{{version}}/connect/comms/productinventorymanagement/v5/productinventory/{ID}_<br><br>**NOTE:**<br>PATCH is available from Winter '27. Only `name`, `description`, and `productSerialNumber` can be updated. |

## GET by ID

Consider you want to retrieve the product whose Asset ID is `02ixx0000004HI0AAM`.

`productOrderItem` is included on this operation only.

### Sample URL

`https://MyDomainName.my.salesforce.com/services/data/v68.0/connect/comms/productinventorymanagement/v5/productinventory/02ixx0000004HI0AAM`

### Sample Response

```
{
  "id": "02ixx0000004HI0AAM",
  "href": "/connect/comms/productinventorymanagement/v5/productinventory/02ixx0000004HI0AAM",
  "isBundle": false,
  "productOffering": {
    "id": "01txx0000006i2fAAA",
    "href": "/services/data/v68.0/sobjects/Product2/01txx0000006i2fAAA",
    "name": "Support",
    "@referredType": "ProductOffering"
  },
  "productOrderItem": [
    {
      "productOrderId": "00000111",
      "orderItemAction": "add",
      "orderItemId": "0000000037",
      "@type": "RelatedProductOrderItem"
    }
  ],
  "description": "Multi field update test",
  "productSerialNumber": "SN-MULTI-001",
  "startDate": "2026-07-03T00:00:00.000Z",
  "terminationDate": "2026-08-02T23:59:59.000Z",
  "name": "Multi-Field-Test",
  "status": "Initial Sale",
  "relatedParty": [
    {
      "id": "001xx000003GYzmAAG",
      "name": "Cloud Kicks",
      "role": "customer",
      "@referredType": "Account"
    }
  ],
  "productPrice": [
    {
      "recurringChargePeriod": "months",
      "priceType": "termdefined",
      "price": {
        "dutyFreeAmount": {
          "unit": "USD",
          "value": 14.99
        },
        "taxIncludedAmount": {
          "unit": "USD",
          "value": 14.99
        },
        "@type": "Price"
      },
      "@type": "ProductPrice"
    }
  ],
  "@type": "Product"
}
```

## GET List

Consider there are multiple products in the inventory and you want to list them.

### Sample URL

`https://MyDomainName.my.salesforce.com/services/data/v68.0/connect/comms/productinventorymanagement/v5/productinventory`

### Sample Response

```
[
  {
    "isBundle": false,
    "terminationDate": "2026-09-02T23:59:59.000Z",
    "productOffering": {
      "id": "01txx0000006i3EAAQ",
      "href": "/services/data/v68.0/sobjects/Product2/01txx0000006i3EAAQ",
      "name": "API Access Premium",
      "@referredType": "ProductOffering"
    },
    "@type": "Product",
    "name": "API Access Premium",
    "id": "02ixx0000004HHiAAM",
    "href": "/connect/comms/productinventorymanagement/v5/productinventory/02ixx0000004HHiAAM",
    "relatedParty": [
      {
        "id": "001xx000003GYzmAAG",
        "name": "Cloud Kicks",
        "role": "customer",
        "@referredType": "Account"
      }
    ],
    "startDate": "2026-08-03T00:00:00.000Z",
    "productPrice": [
      {
        "recurringChargePeriod": "onetime",
        "priceType": "onetime",
        "price": {
          "dutyFreeAmount": {
            "unit": "USD",
            "value": 75.0
          },
          "taxIncludedAmount": {
            "unit": "USD",
            "value": 82.5
          },
          "@type": "Price"
        },
        "@type": "ProductPrice"
      }
    ],
    "status": "Initial Sale"
  }
]
```

## GET List with Fields

Consider you want to list products and return only selected fields.

### Sample URL

`https://MyDomainName.my.salesforce.com/services/data/v68.0/connect/comms/productinventorymanagement/v5/productinventory?fields=name,description,status`

### Sample Response

```
[
  {
    "id": "02ixx0000004HHiAAM",
    "href": "/connect/comms/productinventorymanagement/v5/productinventory/02ixx0000004HHiAAM",
    "name": "API Access Premium",
    "status": "Initial Sale",
    "@type": "Product"
  }
]
```

## GET List with Filters

Consider you want to list products whose status is `Initial Sale`.

### Sample URL

`https://MyDomainName.my.salesforce.com/services/data/v68.0/connect/comms/productinventorymanagement/v5/productinventory?status=Initial%20Sale`

### Sample Response

```
[
  {
    "id": "02ixx0000004HHiAAM",
    "href": "/connect/comms/productinventorymanagement/v5/productinventory/02ixx0000004HHiAAM",
    "name": "API Access Premium",
    "status": "Initial Sale",
    "isBundle": false,
    "@type": "Product"
  }
]
```

## GET with Pagination

`offset` defaults to 0. `pageLimit` defaults to 100.

### Sample URL

`https://MyDomainName.my.salesforce.com/services/data/v68.0/connect/comms/productinventorymanagement/v5/productinventory?offset=0&pageLimit=1`

### Sample Response

The response is a list containing at most `pageLimit` products, starting at `offset`. The shape of each product matches [GET List](#get-list).

## PATCH

PATCH is available from Winter '27. Only `name`, `description`, and `productSerialNumber` can be updated.

### Sample URL

`https://MyDomainName.my.salesforce.com/services/data/v68.0/connect/comms/productinventorymanagement/v5/productinventory/02ixx0000004HI0AAM`

### Sample Request

```
{
  "name": "Multi-Field-Test",
  "description": "Multi field update test",
  "productSerialNumber": "SN-MULTI-001"
}
```

### Sample Response

The response is the updated product. The shape matches [GET by ID](#get-by-id).
