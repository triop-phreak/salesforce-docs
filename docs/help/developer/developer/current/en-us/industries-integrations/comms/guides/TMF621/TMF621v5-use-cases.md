---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8e68be83853b0ee89bfe04699b4f6cf069bc166e520f8eceac348f884a305ec1
title: Overview
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-integrations/comms/guides/TMF621/TMF621v5-use-cases.md
canonical_url: https://developer.salesforce.com/docs/industries/communications/guide/TMF621v5-use-cases.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 88de2b3ac4b8a5f349d3603e1ae34fe2cdc43c7b80c3763dded7008330e7d37b
products:
  - Communications
---
# Overview

- The TMF621 API provides a standardized client interface to Trouble Ticket Management Systems for creating, tracking, and managing trouble tickets as a result of an issue or problem identified by a customer or another system.
  
In general, we can consider the various [use cases](#tmf621-v5-use-cases) listed based on the operation you want to perform.

**important:** Starting from the Winter ’27 release, only the Direct Access option will be supported. The MuleSoft gateway option will be deprecated, and customers must update their integrations to use the Connect/Apex REST endpoints for continued access to the inbound APIs.

## Assumptions:

It is assumed that you have completed the following.

- [Enabling Access to Industry APIs](https://help.salesforce.com/s/articleView?id=sf.access_industry_api.htm&type=5)
- Ensuring that the required licenses and data packs are installed.


**NOTE:**

- For mandatory fields and resource mappings, refer [TMF621 v5 Resource Mappings](https://developer.salesforce.com/docs/industries/communications/guide/tmf621_v5_resource_mapping.html).

## TMF621 v5 Use Cases

| I want to<br>                                                                                                                     | Request Type<br>                                | Example URL<br> <div style="width:190px"></div>                                                                                                                                                                                          |
| --------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Retrieve and display details of a particular caseNumber.                                                                          | [GET by ID](#get-by-id)                         | _{{orgendpoint}}/services/data/{{version}}/connect/comms/troubleticket/v5/troubleticket/{caseNumber}_<br><br>**NOTE:** <br>For invalid case ID, you will receive HTTP 404 error.<br>                                                     |
| List all the tickets present in the system.                                                                                       | [GET List](#get-list)<br>                       | _{{orgendpoint}}/services/data/{{version}}/connect/comms/troubleticket/v5/troubleticket_                                                                                                                                                 |
| List all the tickets present in the system based on the provided field values.                                                    | [GET with Fields](#get-with-fields)<br>         | _{{orgendpoint}}/services/data/{{version}}/connect/comms/troubleticket/v5/troubleticket?fields=name,status,description,priority,ticketType_<br><br>**NOTE:** <br>The requested fields will be part of output, if they have value.<br>    |
| List all the tickets present in the system based on the filter applied.                                                           | [GET with Filters](#get-with-filters)<br>       | _{{orgendpoint}}/services/data/{{version}}/connect/comms/troubleticket/v5/troubleticket?status=Working&fields=priority,status,name,ticketType_<br><br>**NOTE:** <br>The requested fields will be part of output, if they have value.<br> |
| List tickets, limit the number of tickets to a maximum of specified limit, and display results from the page specified by offset. | [GET with Pagination](#get-with-pagination)<br> | _{{orgendpoint}}/services/data/{{version}}/connect/comms/troubleticket/v5/troubleticket?pageLimit=1&offset=1_<br>                                                                                                                        |
| Create a new ticket by providing the required details.                                                                            | [POST](#post)<br>                               | _{{orgendpoint}}/services/data/{{version}}/connect/comms/troubleticket/v5/troubleticket_                                                                                                                                                 |
| Update a ticket by providing the required details.                                                                                | [PATCH](#patch)<br>                             | _{{orgendpoint}}/services/data/{{version}}/connect/comms/troubleticket/v5/troubleticket/{caseNumber}_                                                                                                                                    |
| Delete a ticket.                                                                                                                  | [DELETE](#delete)                               | _{{orgendpoint}}/services/data/{{version}}/connect/comms/troubleticket/v5/troubleticket/{caseNumber}_                                                                                                                                    |

## GET by ID

Consider you want to retrieve details of a particular case. For example, caseNumber = 00001022.
**NOTE:** CaseNumber is the unique identifier.

### Sample URL

`https://vlocity-1f5-dev-ed.develop.my.salesforce.com/services/data/v62.0/connect/comms/troubleticket/v5/troubleticket/00001002`

### Sample Response

```
200 OK
{
    "id": "00001002",
    "href": "/connect/comms/troubleticket/v5/troubleticket/00001002",
    "name": "Seeking guidance on electrical wiring installation for GC5060",
    "ticketType": "Electrical",
    "priority": "High",
    "description": "Case description for testing",
    "status": "Working",
    "@type": "TroubleTicket",
    "severity": "Major",
    "creationDate": "Wed Jul 10 15:58:07 GMT 2024",
    "lastUpdate": "Thu Jul 11 12:16:28 GMT 2024",
    "externalIdentifier": [
        {
            "id": "External001",
            "@type": "ExternalIdentifier"
        }
    ],
    "channel": {
        "name": "Web",
        "id": "1",
        "@type": "ChannelRef"
    },
    "statusChangeHistory": [
        {
            "status": "Working",
            "statusChangeDate": "Thu Jul 11 08:30:59 GMT 2024",
            "@type": "StatusChange"
        }
    ],
    "note": [
        {
            "author": "005xx000001X7q9AAC",
            "text": "CaseComment 1",
            "@type": "CaseComment"
        },
        {
            "author": "005xx000001X7q9AAC",
            "text": "CaseComment 2",
            "@type": "CaseComment"
        }
    ],
    "troubleTicketRelationship": [
        {
            "id": "00001000",
            "href": "/connect/comms/troubleticket/v5/troubleticket/00001000",
            "name": "Starting generator after electrical failure",
            "relationshipType": "Parent",
            "@type": "TroubleTicketRelationship"
        }
    ],
    "relatedParty": [
        {
            "role": "Customer - Direct",
            "partyOrPartyRole": {
                "id": "001xx000003GYiGAAW",
                "href": "/services/data/v60.0/sobjects/Account/001xx000003GYiGAAW",
                "name": "United Oil &amp; Gas Corp.",
                "@type": "PartyRef",
                "@referredType": "Account"
            },
            "@type": "RelatedPartyRefOrPartyRoleRef"
        },
        {
            "role": "Contact",
            "partyOrPartyRole": {
                "id": "003xx000004WhFvAAK",
                "href": "/services/data/v60.0/sobjects/Contact/003xx000004WhFvAAK",
                "name": "Stella Pavlova",
                "@type": "PartyRef",
                "@referredType": "Contact"
            },
            "@type": "RelatedPartyRefOrPartyRoleRef"
        }
    ],
    "relatedEntity": [
        {
            "role": "Asset",
            "@type": "RelatedEntity",
            "entity": {
                "id": "02ixx0000004HHiAAM",
                "href": "/services/data/v60.0/sobjects/Asset/02ixx0000004HHiAAM",
                "name": "Test Asset",
                "@type": "EntityRef",
                "@referredType": "Asset"
            }
        }
    ],
    "attachment": [
        {
            "name": "export",
            "id": "069xx0000004C92AAE",
            "description": "sample description",
            "attachmentType": "JSON",
            "mimeType": "MimeType",
            "url": "url",
            "@type": "AttachmentRef"
        }
    ]
}
```

## GET List

Consider there are multiple tickets in the system and you want to list all of them.

### Sample URL

`https://vlocity-1f5-dev-ed.develop.my.salesforce.com/services/data/v62.0/connect/comms/troubleticket/v5/troubleticket`

### Sample Response

```
200 OK

[
    {
        "@type": "TroubleTicket",
        "lastUpdate": "Wed Jul 10 15:58:07 GMT 2024",
        "resolutionDate": "Wed May 24 18:59:51 GMT 2023",
        "name": "Starting generator after electrical failure",
        "description": "Case description for testing",
        "severity": "Major",
        "channel": {
            "name": "Phone",
            "id": "1",
            "@type": "ChannelRef"
        },
        "ticketType": "Electrical",
        "id": "00001000",
        "href": "/connect/comms/troubleticket/v5/troubleticket/00001000",
        "priority": "High",
        "creationDate": "Wed Jul 10 15:58:07 GMT 2024",
        "relatedParty": [
            {
                "role": "Customer - Direct",
                "partyOrPartyRole": {
                    "id": "001xx000003GYiBAAW",
                    "href": "/services/data/v60.0/sobjects/Account/001xx000003GYiBAAW",
                    "name": "Edge Communications",
                    "@type": "PartyRef",
                    "@referredType": "Account"
                },
                "@type": "RelatedPartyRefOrPartyRoleRef"
            },
            {
                "role": "Contact",
                "partyOrPartyRole": {
                    "id": "003xx000004WhFoAAK",
                    "href": "/services/data/v60.0/sobjects/Contact/003xx000004WhFoAAK",
                    "name": "Rose Gonzalez",
                    "@type": "PartyRef",
                    "@referredType": "Contact"
                },
                "@type": "RelatedPartyRefOrPartyRoleRef"
            }
        ],
        "status": "Closed"
    },
    {
        "troubleTicketRelationship": [
            {
                "id": "00001000",
                "href": "/connect/comms/troubleticket/v5/troubleticket/00001000",
                "name": "Starting generator after electrical failure",
                "relationshipType": "Parent",
                "@type": "TroubleTicketRelationship"
            }
        ],
        "@type": "TroubleTicket",
        "resolutionDate": "Wed May 24 18:59:51 GMT 2023",
        "description": "Case description for testing",
        "severity": "Major",
        "channel": {
            "name": "Phone",
            "id": "1",
            "@type": "ChannelRef"
        },
        "ticketType": "Electrical",
        "priority": "High",
        "creationDate": "Wed Jul 10 15:58:07 GMT 2024",
        "relatedParty": [
            {
                "role": "Customer - Direct",
                "partyOrPartyRole": {
                    "id": "001xx000003GYiGAAW",
                    "href": "/services/data/v60.0/sobjects/Account/001xx000003GYiGAAW",
                    "name": "United Oil &amp; Gas Corp.",
                    "@type": "PartyRef",
                    "@referredType": "Account"
                },
                "@type": "RelatedPartyRefOrPartyRoleRef"
            },
            {
                "role": "Contact",
                "partyOrPartyRole": {
                    "id": "003xx000004WhG5AAK",
                    "href": "/services/data/v60.0/sobjects/Contact/003xx000004WhG5AAK",
                    "name": "Avi Green",
                    "@type": "PartyRef",
                    "@referredType": "Contact"
                },
                "@type": "RelatedPartyRefOrPartyRoleRef"
            }
        ],
        "lastUpdate": "Thu Jul 11 09:34:13 GMT 2024",
        "name": "Performance inadequate for second consecutive week",
        "id": "00001001",
        "href": "/connect/comms/troubleticket/v5/troubleticket/00001001",
        "status": "Closed"
    }
]
```

## GET with Fields

Consider you want to retrieve all the tickets by applying the requested fields. The requested fields will be part of output if they are have value.
Following fields are available for selection.

- name
- status
- description
- priority
- ticketType

### Sample URL

`https://vlocity-1f5-dev-ed.develop.my.salesforce.com/services/data/v62.0/connect/comms/troubleticket/v5/troubleticket?fields=name,status,description,priority,ticketType`

### Sample Response

The fields `id`, `href`, and `@type` are always present in the response.

```
200 OK

[
    {
        "@type": "TroubleTicket",
        "name": "without relatedparty",
        "description": "Case description for testing",
        "ticketType": "Electrical",
        "id": "00001083",
        "href": "/connect/comms/troubleticket/v5/troubleticket/00001083",
        "priority": "High",
        "status": "Working"
    },
    {
        "@type": "TroubleTicket",
        "name": "without relatedparty",
        "description": "Case description for testing",
        "ticketType": "Electrical",
        "id": "00001081",
        "href": "/connect/comms/troubleticket/v5/troubleticket/00001081",
        "priority": "High",
        "status": "Working"
    },
    {
        "@type": "TroubleTicket",
        "name": "without relatedparty",
        "description": "Case description for testing",
        "ticketType": "Electrical",
        "id": "00001084",
        "href": "/connect/comms/troubleticket/v5/troubleticket/00001084",
        "priority": "High",
        "status": "Working"
    },
    {
        "@type": "TroubleTicket",
        "name": "without relatedparty",
        "description": "Case description for testing",
        "ticketType": "Electrical",
        "id": "00001085",
        "href": "/connect/comms/troubleticket/v5/troubleticket/00001085",
        "priority": "High",
        "status": "Working"
    }
]
```

## GET with Filters

Consider you want to retrieve all the tickets present in the system with filtering supported for following fields.<br>

- status
- priority
- ticketType

### Sample URL

`https://vlocity-1f5-dev-ed.develop.my.salesforce.com/services/data/v62.0/connect/comms/troubleticket/v5/troubleticket?status=Working&fields=priority,status,name,ticketType`

### Sample Response

```
200 OK

[
    {
        "@type": "TroubleTicket",
        "name": "Seeking guidance on electrical wiring installation for GC5060",
        "ticketType": "Electrical",
        "id": "00001002",
        "href": "/connect/comms/troubleticket/v5/troubleticket/00001002",
        "priority": "High",
        "status": "Working"
    },
    {
        "@type": "TroubleTicket",
        "name": "summer",
        "ticketType": "Electrical",
        "id": "00001027",
        "href": "/connect/comms/troubleticket/v5/troubleticket/00001027",
        "priority": "High",
        "status": "Working"
    },
    {
        "@type": "TroubleTicket",
        "name": "summer",
        "ticketType": "Electrical",
        "id": "00001028",
        "href": "/connect/comms/troubleticket/v5/troubleticket/00001028",
        "priority": "High",
        "status": "Working"
    }
]
```

## GET with Pagination

Consider you want to retrieve list of tickets and apply required pagination query.

### Sample URL

`https://vlocity-1f5-dev-ed.develop.my.salesforce.com/services/data/v62.0/connect/comms/troubleticket/v5/troubleticket?pageLimit=1&offset=2`

**NOTE:** If the total tickets are 22, the above pagination query pageLimit=1&offset=2 will start display from page 3 by skipping 2 records and each page will contain 1 record.

### Sample Response

```
200 OK

[
    {
        "channel": {
            "@type": "Channel",
            "name": "Phone",
            "id": "1"
        },
        "relatedParty": [
            {
                "@type": "RelatedPartyRefOrPartyRoleRef",
                "role": "Customer",
                "partyOrPartyRole": {
                    "id": "001RO000003zz9SYAQ",
                    "name": "Burlington Textiles Corp of America",
                    "@type": "PartyRef",
                    "@referredType": "Account"
                }
            },
            {
                "@type": "RelatedPartyRefOrPartyRoleRef",
                "role": "Contact",
                "partyOrPartyRole": {
                    "id": "003RO00000366d5YAA",
                    "name": "Jack Rogers",
                    "@type": "PartyRef",
                    "@referredType": "Contact"
                }
            }
        ],
        "statusChangeDate": "2022-09-21T05:24:40.000Z",
        "name": "sample name from subject",
        "id": "00001020",
        "lastUpdate": "2022-09-21T05:24:40.000+0000",
        "resolutionDate": "2021-08-03T18:59:51.000+0000",
        "ticketType": "Electrical",
        "status": "Closed",
        "priority": "Medium",
        "creationDate": "2022-09-21T05:24:40.000+0000",
        "href": "/services/apexrest/vlocity_cmt/tmforum/troubleticket/v57.0/troubleticket/00001020",
        "description": "Case description for testing",
        "severity": "Major",
        "@type": "TroubleTicket"
    },
    {
        "channel": {
            "@type": "Channel",
            "name": "Phone",
            "id": "1"
        },
        "relatedParty": [
            {
                "@type": "RelatedPartyRefOrPartyRoleRef",
                "role": "Customer",
                "partyOrPartyRole": {
                    "id": "001RO000003zz9WYAQ",
                    "name": "United Oil & Gas Corp.",
                    "@type": "PartyRef",
                    "@referredType": "Account"
                }
            },
            {
                "@type": "RelatedPartyRefOrPartyRoleRef",
                "role": "Contact",
                "partyOrPartyRole": {
                    "id": "003RO00000366dAYAQ",
                    "name": "Stella Pavlova",
                    "@type": "PartyRef",
                    "@referredType": "Contact"
                }
            }
        ],
        "statusChangeDate": "2022-09-21T05:24:40.000Z",
        "name": "sample name from subject",
        "id": "00001021",
        "lastUpdate": "2022-09-21T05:24:40.000+0000",
        "resolutionDate": "2021-08-03T18:59:51.000+0000",
        "ticketType": "Structural",
        "status": "Closed",
        "priority": "High",
        "creationDate": "2022-09-21T05:24:40.000+0000",
        "href": "/services/apexrest/vlocity_cmt/tmforum/troubleticket/v57.0/troubleticket/00001021",
        "description": "Case description for testing",
        "severity": "Major",
        "@type": "TroubleTicket"
    }
]
```

## POST

Consider you want to create a new ticket.

**Prerequisites**
These are the prerequisites for the POST operation.

- These are mandatory fields. You need to specify the values for the following the mandatory fields.
  - description
  - ticketType
  - severity
- Define picklist values for `CaseTroubleTicket.Severity` and for the fields `ticketType`, `status`, `priority`, and `origin` in Case entity.
  The values passed for these attributes in post payload must be present in the system. These will not be validated.
- The field `CaseNumber` is the unique identifier.
- For Account/Contact/Asset, reference is their Salesforce ID.
- Enable FLS read/edit for all the Case resource fields for the User Profile.

### Sample URL

`https://vlocity-1f5-dev-ed.develop.my.salesforce.com/services/data/v62.0/connect/comms/troubleticket/v5/troubleticket`

### Sample Request

```
{
    "name": "summer",
    "ticketType": "Electrical",
    "priority": "High",
    "description": "Case description for testing",
    "status": "Working",
    "severity": "Critical",
    "@type" : "troubleticket",
    "externalIdentifier": [
        {
            "id": "External001"
        }
    ],
    "channel": {
        "name": "Web",
        "id": "1"
    },
    "note": [
        {
            "author": "005xx000001X7q9AAC",
            "text": "CaseComment 1",
            "@type": "CaseComment"
        },
        {
            "author": "005xx000001X7q9AAC",
            "text": "CaseComment 2"
        }
    ],
    "troubleTicketRelationship": [
        {
            "id": "00001002"
        }
    ],
    "relatedParty": [
        {
            "role": "Customer - Direct",
            "partyOrPartyRole": {
                "id" : "001xx000003GYiGAAW",
                "name": "United Oil &amp; Gas Corp.",
                "@type": "PartyRef",
                "@referredType": "Account"
            },
            "@type": "RelatedPartyRefOrPartyRoleRef"
        },
        {
            "role": "Contact",
            "partyOrPartyRole": {
                "id" : "003xx000004WhFoAAK",
                "name": "Rosa",
                "@type": "PartyRef",
                "@referredType": "Contact"
            },
            "@type": "RelatedPartyRefOrPartyRoleRef"
        }
    ],
    "relatedEntity": [
        {
        "role": "Asset",
        "@type": "RelatedEntity",
        "entity":{
            "id": "02ixx0000004HHiAAM",
            "name": "test asset",
            "@type": "EntityRef",
            "@referredType": "Asset"
            }
        }
    ],
    "attachment": [
        {
            "description": "Scanned disputed bill",
            "attachmentType": "billCopy",
            "mimeType": "image/png",
            "name": "March Bill",
            "url": "https://mycsp.com:7070/docloader?docnum=3534555",
            "@type": "AttachmentRef"
        }
    ]
}
```

### Sample Response

```
201 created
{
    "id": "00001094",
    "href": "/connect/comms/troubleticket/v5/troubleticket/00001094",
    "name": "summer",
    "ticketType": "Electrical",
    "priority": "High",
    "description": "Case description for testing",
    "status": "Working",
    "@type": "TroubleTicket",
    "severity": "Critical",
    "creationDate": "Mon Jul 15 06:56:23 GMT 2024",
    "lastUpdate": "Mon Jul 15 06:56:23 GMT 2024",
    "externalIdentifier": [
        {
            "id": "External001",
            "@type": "ExternalIdentifier"
        }
    ],
    "channel": {
        "name": "Web",
        "id": "1",
        "@type": "ChannelRef"
    },
    "note": [
        {
            "author": "005xx000001X7q9AAC",
            "text": "CaseComment 1",
            "@type": "CaseComment"
        },
        {
            "author": "005xx000001X7q9AAC",
            "text": "CaseComment 2",
            "@type": "CaseComment"
        }
    ],
    "troubleTicketRelationship": [
        {
            "id": "00001002",
            "href": "/connect/comms/troubleticket/v5/troubleticket/00001002",
            "name": "Seeking guidance on electrical wiring installation for GC5060",
            "relationshipType": "Parent",
            "@type": "TroubleTicketRelationship"
        }
    ],
    "relatedParty": [
        {
            "role": "Customer - Direct",
            "partyOrPartyRole": {
                "id": "001xx000003GYiGAAW",
                "href": "/services/data/v60.0/sobjects/Account/001xx000003GYiGAAW",
                "name": "United Oil &amp; Gas Corp.",
                "@type": "PartyRef",
                "@referredType": "Account"
            },
            "@type": "RelatedPartyRefOrPartyRoleRef"
        },
        {
            "role": "Contact",
            "partyOrPartyRole": {
                "id": "003xx000004WhFoAAK",
                "href": "/services/data/v60.0/sobjects/Contact/003xx000004WhFoAAK",
                "name": "Rose Gonzalez",
                "@type": "PartyRef",
                "@referredType": "Contact"
            },
            "@type": "RelatedPartyRefOrPartyRoleRef"
        }
    ],
    "relatedEntity": [
        {
            "role": "Asset",
            "@type": "RelatedEntity",
            "entity": {
                "id": "02ixx0000004HHiAAM",
                "href": "/services/data/v60.0/sobjects/Asset/02ixx0000004HHiAAM",
                "name": "Test Asset",
                "@type": "EntityRef",
                "@referredType": "Asset"
            }
        }
    ],
    "attachment": [
        {
            "name": "March Bill",
            "id": "069xx0000004DBYAA2",
            "description": "Scanned disputed bill",
            "attachmentType": "LINK",
            "mimeType": "MimeType",
            "url": "https://mycsp.com:7070/docloader?docnum=3534555",
            "@type": "AttachmentRef"
        }
    ]
}
```


## PATCH

Consider you want to update details of a particular trouble ticket.

### Sample URL

`https://vlocity-1f5-dev-ed.develop.my.salesforce.com/services/data/v62.0/connect/comms/troubleticket/v5/troubleticket/00001027`

### Sample Request

```
{
  "name": "Updated Trouble Ticket Name",
  "description": "Updated description",
  "status": "In Progress",
  "priority": "High"
}
```

### Sample Response

```
{
  "id": "00001027",
  "name": "Updated Trouble Ticket Name",
  "description": "Updated description",
  "status": "In Progress",
  "priority": "High"
}
```

**note:** Specify either a CaseNumber (for example, 00001027) or a Salesforce ID (for example, 500xx000001ABCDEF) as the troubleTicketId. The handler automatically resolves the CaseNumber to its corresponding Salesforce ID, if necessary.


## DELETE

Consider you want to delete details of a particular trouble ticket.

### Sample URL

`https://vlocity-1f5-dev-ed.develop.my.salesforce.com/services/data/v62.0/connect/comms/troubleticket/v5/troubleticket/00001002`

### Sample Request

No request body.

### Sample Response

Status code 204 with no response body
