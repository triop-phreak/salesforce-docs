---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 640218d67d1f8f2b94bee13791b437d90590f64a95d7bc723a1b916734b59496
title: Post Save Operations Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/requests/connect-requests-post-save-input.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-requests-post-save-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3cdc7840f445d3730afe1e60892c9e18feb47d46bd35fb04f42c6137af71733e
products:
  - Health
---

# Post Save Operations Input

The properties context containing identities for newly initialized record objects.

## JSON example


```nolang
{
  "templateIdentifier": "InvoiceTemplate",
  "savedRecords": [
    {
      "id": "a1x5g000000ABC123",
      "objectName": "Invoice__c",
      "referenceId": "INV_1"
    }
  ]
}

```

## Properties

|Property​ Name|Type|Des​cription|Required|
|--------------|----|------------|--------|
|`template​Iden​tifier`|String|The identification lookup mapping template tracking string.|Required|
|`saved​Records`|Object|The summary target collection listing successfully inserted record objects reference IDs.|Required|

