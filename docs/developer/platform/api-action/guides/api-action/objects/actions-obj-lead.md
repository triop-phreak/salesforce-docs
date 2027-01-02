---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dc05ba1aadb1445182337d3079c9c9a86248ac0362c0120edf15b144a137010b
title: Lead Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-action/guides/api-action/objects/actions-obj-lead.md
canonical_url: https://developer.salesforce.com/docs/platform/api-action/guide/actions-obj-lead.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 73ab14cba5d4fd1d43c643c6cb636cbaaf87abb6f1481c896f2975c564e88011
products:
  - Salesforce Platform
---

# Lead Action

Manage your leads by using the invocable action.

Leads must be enabled in your org. The user must have read and edit permissions for leads.

## Supported REST HTTP Methods

**URIs**

[Apply Lead Assignment Rules](#apply-lead-assignment-rules): `/services/data/vXX.X/actions/standard/invocableApplyLeadAssignmentRules`

**Formats:** JSON, XML

**HTTP Methods:** GET, HEAD, POST

**Authentication:** `Authorization: Bearer token`

**Other Information:** [Error Response Types](#error-response-types)

## Apply Lead Assignment Rules

Run lead assignment rules on a collection of leads.

The Apply Lead Assignment Rules action can process up to 20 lead records at a time.

Available in API version 54.0.

URI: `/services/data/vXX.X/actions/standard/invocableApplyLeadAssignmentRules`

|Input|Type|Description|
|-----|----|-----------|
|`LeadIds`|String Collection|Required. A collection of lead IDs to run lead assignment rules for.|

**Sample Input**

This code runs lead assignment rules for two leads:

```apex
{"inputs": [ {
      "leadId" : "00QR00000006LE8OAM"
    },
    {
        "leadId" : "00QR00000006LEDOA2"
    }]
}
```

**Sample Output**

This code sample illustrates a response when the action succeeds.

```apex
[ {
         "actionName" : "invocableApplyLeadAssignmentRules",
         "isSuccess" : true
         } ]
```

## Error Response Types

Sales Engagement actions can respond with success or errors.

If any type of error occurs with an action, the `isSuccess` field is `false`.

This example illustrates an error caused when the user has insufficient access to leads when calling the Apply Lead Assignment Rules action.

```nolang
[ {
  "actionName" : "invocableApplyLeadAssignmentRules",
  "errors" : [ {
    "statusCode" : "INSUFFICIENT_ACCESS_OR_READONLY",
    "message" : "Looks like you don't have access to this record. Your Salesforce admin can help with that.",
    "fields" : [ ]
  } ],
  "isSuccess" : false,
  "outputValues" : null
} ]
```

This example illustrates an error caused when the lead IDs passed to the Apply Lead Assignment Rules action are invalid.

```nolang
[ {
  "actionName" : "invocableApplyLeadAssignmentRules",
  "errors" : [ {
    "statusCode" : "UNKNOWN_EXCEPTION",
    "message" : "Something's not right with one or more the specified LeadIds. Check the IDs and try again.",
    "fields" : [ ]
  } ],
  "isSuccess" : false,
  "outputValues" : null
} ]
```

This example illustrates an error caused when one of the leads passed to the Apply Lead Assignment Rules action has been deleted.

```nolang
[ {
  "actionName" : "invocableApplyLeadAssignmentRules",
  "errors" : [ {
    "statusCode" : "ENTITY_IS_DELETED",
    "message" : "One or more of the specified LeadIds were deleted. Check the IDs and try again.",
    "fields" : [ ]
  } ],
  "isSuccess" : false,
  "outputValues" : null
} ]
```

