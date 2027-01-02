---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 11bb84c7f48d276072a7f8fd4d115e421e9890aac9f889d1d1098df4be794ea7
title: Document Decision
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/discovery-framework/connect-resources-document-decision.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-document-decision.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b6f12a50dc398246a61bf521bb67bd2da57d2865e94af517456105036ba0076f
products:
  - Industry Solutions
---

# Document Decision

Invoke a Decision Table, accept key-value pairs that match the Decision Table keys, and return either Document Types or Document Categories and the Document Types associated with them.

For example, one use case is applying for a driver's license. Based on questions about where the applicant lives, a Decision Table can list the documents to be uploaded for proof of identity.

The Decision Table must be active and have DocumentDecisionRequirement, a platform object, as its Source Object. This platform object stores the Decision Table's inputs, outputs, and business rules.

One of the Decision Table outputs must be DocumentReferenceObjectId, which references a Document Type or Document Category object. An optional output is isUploadRequired, which sets the default for the Document Categories property isRequired. These two outputs don’t appear in the connect API’s outputs.

## Resource



```nolang
/connect/document-matrix/document-decision/{decisionTableId}
```

The {decisionTableId} parameter is the ID of the decision table.

## Available Version

59.0

## Requires Chatter

No

## HTTP Methods

POST

## Request Body for POST

### JSON Example



```nolang
{
  "inputs": [
    {
      "Country": "USA",
      "State": "CA"
    }
  ]
}
```

### Properties

| Name     | Type                        | Description                                                                                                               | Required or Optional | Available Version |
| -------- | --------------------------- | ------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `inputs` | List\<Map\<String, Object>> | List of inputs passed to Decision Table. Each key is a Decision Table field name, and each value is valid for that field. | Required             | 59.0              |

## Response Body for POST

[Document Decision Response](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-document-decision-response.md)
