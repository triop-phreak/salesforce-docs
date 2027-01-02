---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2d22037b70cbf7dd5f2a5d4be02160856f6acce817ec66dabd25139717c0e0fa
title: Retrieve Details of Items in a Picklist
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/comms-t-retrieve-details-of-items-in-a-picklist.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/comms-t-retrieve-details-of-items-in-a-picklist.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 037d10e2c3ea62d389e51d4bfdd9b3421cd10722d1697740a1bde0ce72b9eb71
products:
  - Industry Solutions
---
# Retrieve Details of Items in a Picklist

Retrieve the details of items in a picklist by specifying its ID in the resource URI.

```nolang
GET v2/epc/picklists/{picklist_ID}/items
```

## Remote Method

```nolang
readPicklistValue
```

## REST Handler

```nolang
APIPicklistItemRestHandler
```

## Apex Remote Service

```nolang
PCAppHandler
```

## Package

Communication (vlocity_cmt)

## API Parameters and Response Format

For API parameter names and descriptions, see the [Swagger (OpenAPI) reference documentation for Industries EPC REST APIs](https://developer.salesforce.com/docs/industries/cme/references/epc?meta=Summary).

## Resource Information

| Response Format | JSON                                                                  |
| --------------- | --------------------------------------------------------------------- |
| Resource URL    | `/services/apexrest/{namespace}/v2/epc/picklists/{picklist_ID}/items` |


## Example Request

```nolang
GET v2/epc/picklists/01t3h000001gyCFAAY/items
```

## Example Result

```
{
    "epcResponse": {
        "entities": [
            {
                "entity": {
                    "attributes": {
                        "type": "Product2",
                        "url": "/services/data/v52.0/sobjects/Product2/01t3h000001gyCFAAY"
                    },
                    "vlocity_cmt__VersionLabel__c": "Version-1",
                    "Name": "Product-0004",
                    "ProductCode": "Product-0004",
                    "vlocity_cmt__SpecificationType__c": "Offer",
                    "vlocity_cmt__SpecificationSubType__c": "Bundle",
                    "vlocity_cmt__LifecycleStatus__c": "Draft",
                    "vlocity_cmt__GlobalGroupKey__c": "a4096cc5-8bbb-cfd5-7b93-869a7c2b4caf",
                    "RecordTypeId": "0123h000000slEnAAI",
                    "Id": "01t3h000001gyCFAAY",
                    "RecordType": {
                        "attributes": {
                            "type": "RecordType",
                            "url": "/services/data/v52.0/sobjects/RecordType/0123h000000slEnAAI"
                        },
                        "Id": "0123h000000slEnAAI",
                        "Name": "Product"
                    }
                }
            }
        ],
        "overallResult": "success"
    }
}

```

