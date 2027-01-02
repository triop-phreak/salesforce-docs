---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3fef5734fda4c04823bccff5910cd12a5e893472bd6f668b0c8fd1e6a03aafd0
title: SalesTrxnDeleteEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/dynamic-revenue-orchestrator/standard-objects/sforce-api-objects-salestrxndeleteevent.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-salestrxndeleteevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f2dce15c1ac9ab49bbde08ad82e671d7ac2393b7809876addc3313f6ce1c5325
products:
  - Revenue Cloud
---

# SalesTrxnDeleteEvent

Represents the platform event that triggers the deletion of sales transaction fulfillment request records when the corresponding reference records are deleted. This object is available in API version 64.0 and later.

## Supported Calls

`create()`, `describeSObjects()`

## Fields

### ReferenceObjectIdentifier

-   **Type**: string
-   **Properties**: Create, Nillable
-   **Description**: Object identifier for the sales transaction fulfillment request to be deleted.

