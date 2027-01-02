---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bae010c94ffa55526188fd1ecd8814a8db1720df44c8baeaa815d60a2a3c1c78
title: Delete Picklists
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/comms-t-delete-picklists.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/comms-t-delete-picklists.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b59c517801678611640111c0e774e6c2e775e5d9f52f24e7ebb198fd600704cd
products:
  - Industry Solutions
---
# Delete Picklists

Delete picklists in Vlocity Product Console by specifying them in the URI.

```nolang
DEL /v2/epc/picklists/{picklist_ID}
```

## Remote Method

```nolang
deletePicklist
```

## REST Handler

```nolang
APIPicklistRestHandler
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

| Response Format | JSON                                                            |
| --------------- | --------------------------------------------------------------- |
| Resource URL    | `/services/apexrest/{namespace}/v2/epc/picklists/{picklist_ID}` |

## Example Request

```nolang
DELETE /v2/epc/picklists/a313h000000rqfRAAQ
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
                        "url": "/services/data/v52.0/sobjects/vlocity_cmt__Picklist__c/a313h000000rqfRAAQ"
                    },
                    "Id": "a313h000000rqfRAAQ"
                }
            }
        ],
        "overallResult": "success"
    }
}
```
