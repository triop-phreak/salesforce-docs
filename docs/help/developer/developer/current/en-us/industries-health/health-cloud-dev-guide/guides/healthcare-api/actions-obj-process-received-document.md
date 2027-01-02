---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5e0f72b5711b1f53b5e833c2907d47bc09935315b136e1d88f699f891bb29203
title: Process Received Document Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/actions-obj-process-received-document.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/actions-obj-process-received-document.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c054aa7ae9fbdf5d3f92b5395143d1ecc89a1dab083aef75f6a2eb9f949044aa
products:
  - Health
---

# Process Received Document Action

Create a record with the processed results of the specified received document.

This action is available in API version 59.0 and later.

## Special Access Rules

The Document Checklist and Intelligent Document Workspace permission set licenses are required to access the Process Received Document action.

## Supported REST HTTP Methods

**URI**: `/services/data/vXX.X/actions/standard/processReceivedDocument`

Where `XX.X` is the latest API version.

**Formats**: JSON, XML

**HTTP Methods**: POST

**Authentication**: `Authorization: Bearer TOKEN`

Where `TOKEN` is your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`additionalFields`|sObject|Record containing the additional fields to create or update in the target object, which aren't present in the Intelligent Document Reader field mappings.|
|`documentTypeId`|string|ID of the document type record that’s used in the template with the Intelligent Document Reader field mappings to use to process the received document.|
|`ignoreFieldValueConflict`|boolean|Indicates whether to ignore conflicts in Optical Character Recognition (OCR) (`true`) or not (`false`). The default value is `false`.|
|`objectApiName`|string|API name of the target object to create or update a record for.|
|`override​Confidence​Score​Threshold`|integer|Conflict confidence score threshold value to use for the extracted value.|
|`receivedDocumentId`|string|Required.<br/>ID of the received document record to process.|
|`recordTypeId`|string|ID of the record type of the target object to create a record for.|
|`templateApiName`|string|API name of the template with the Intelligent Document Reader field mappings to use to process the received document.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`recordId`|string|ID of the record created by the action.|

## Example

**POST**

Here’s a sample request for the Process Received Document action.


```nolang

{ 
  "inputs" : [
    {
      "receivedDocumentId" : "0ioRM00000002nPYAQ",
      "objectApiName" : "Demo__c",
      "templateApiName" : "InsuranceCard",
      "recordTypeId" : "012RM0000005c7bYAA",
      "documentTypeId" : "0deRM00000000GnYAI"
    }
  ]
}
```

Here’s a sample response for the Process Received Document action.


```nolang

[
  {
    "actionName": "processReceivedDocument",
    "errors": null,
    "isSuccess": true,
    "outputValues": {
      "recordId": "a00RM000001DZ6ZYAW"
    }
  }
]
```

