---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c72a222229b2390661f672435d4fe388e8bef1a339038c9cf6e9e55488f8596d
title: Delete Picklist Items
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/comms-t-delete-picklist-items.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/comms-t-delete-picklist-items.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 28e2c1abd6a70d7eec90f8cd2169e9bbaa2df2b98ec0cca34e61fa84933ac2ac
products:
  - Industry Solutions
---
# Delete Picklist Items

Delete picklist items in Vlocity Product Console by specifying them in the URI.

```nolang
DEL /v2/epc/picklists/{picklist_ID}/items/{item_ID}
```

## Remote Method

```nolang
deletePicklistValue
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
| Resource URL    | `/services/apexrest/{namespace}/v2/epc/{picklist_ID}/items/{item_ID}` |

## Example Request

```nolang
DELETE /v2/epc/picklists/a313h000000rqfbAAA/items/a313h000000rqfRAAQ

```

## Example Result

```
{
    "epcResponse": {
        "entities": [
            {
                "entity": {
                    "attributes": {
                        "type": "vlocity_cmt__Picklist__c",
                        "url": "/services/data/v52.0/sobjects/vlocity_cmt__Picklist__c/a313h000000rqfbAAA"
                    },
                    "Id": "a313h000000rqfbAAA"
                }
            }
        ],
        "overallResult": "success"
    }
}
```
