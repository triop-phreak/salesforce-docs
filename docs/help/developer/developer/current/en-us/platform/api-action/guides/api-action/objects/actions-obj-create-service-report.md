---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: df87f4541ff29974c3d880e065e6318f56b8c11da1cba3dc2d4cb6898aa49bd4
title: Create Service Report Actions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-action/guides/api-action/objects/actions-obj-create-service-report.md
canonical_url: https://developer.salesforce.com/docs/platform/api-action/guide/actions-obj-create-service-report.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4f693c662fb0a3196924fa0a211a5ad989bdec1dcb6d40301fc08041b0d8cd46
products:
  - Salesforce Platform
---

# Create Service Report Actions

Creates a service report for a service appointment, work order, or work order line item.

This object is available in API version 39.0 and later.

**note:** The Create Service Report action can't be triggered from a flow. To automatically launch the report preview and signature interface in the Salesforce Field Service Mobile app, create an app extension named Service_Report_Flow. For more information, see [Build Flows for the Field Service Mobile App](https://help.salesforce.com/s/articleView?id=service.mfs_flow_build.htm&type=5).

## Supported REST HTTP Methods

**URI:** `/services/data/vXX.X/actions/standard/createServiceReport`

**Formats:** JSON

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer token`

## Inputs

| Input        | Type      | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| ------------ | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `entityId`   | reference | Required. The ID of the service appointment, work order, or work order line item that the service report is created for.                                                                                                                                                                                                                                                                                                                                                                                     |
| `signatures` | string    | Optional. A list of JSON definitions for a digital signature. Each object includes: `data` (Required, base64-encoded signature image), `contentType` (Required, file type of the signature), `signatureType` (Required, role of the signer such as "Customer"), and optionally `name` (block title), `place` (place of signing), `signedBy` (signer name), and `signedDate` (date of signing). Each signature block must use a unique signature type matching the service report template's signature types. |
| `templateId` | reference | Required. The ID of the standard or custom service report template that is used to create the service report.                                                                                                                                                                                                                                                                                                                                                                                                |

## Usage

**Sample Input**

The following code sample creates a service report with two signatures by making an Apex callout to the `createServiceReport` action REST API resource.

```apex

    {
       "inputs" : [ {
          "entityId" : "0WOxx000000001E",
             "signatures" : [
                      {"data":"Base64 code for the captured signature image",
                      "contentType":"image/png",
                      "name":"Customer Signature",
                      "signatureType":"Customer",
                      "place":"San Francisco",
                      "signedBy":"John Doe",
                      "signedDate":"Thu Jul 13 22:34:43 GMT 2017"
                      },
                      {"data":"Base64 code for the captured signature image",
                      "contentType":"image/png",
                      "name":"Technician Signature",
                      "signatureType":"Technician"
                      }],
             "templateId" : "0SLR00000004DBFOA2"
       } ]
    }

```
