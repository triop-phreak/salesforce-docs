---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d3bac68cb8a290e1607e12a994b889aa16c1c33fa40e194fb0d9adaf41fd2be7
title: Catalog Requests
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/svc_catalog_requests.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.svc_catalog_requests.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a4cfa6111c01dacddad855a425635175c9ddf6a22c04fdab9f3bf402053c01c7
description: Catalog requests are created when a Service Catalog customer submits a request for a catalog item. Requests let customers follow the status of a requested item and let you report on requests.
products:
  - Service Cloud
release: "264"
---
# Catalog Requests

Catalog requests are created when a Service Catalog customer submits a request for a catalog item. Requests let customers follow the status of a requested item and let you report on requests.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

A request is linked to other Salesforce records through CatalogReqRelatedItem records. CatalogRequest and CatalogReqRelatedItem are data objects.

Requests are linked to other Salesforce records and are created in an open state under these conditions.

- The fulfillment is based on a screen flow.
- The fulfillment provides an output variable named SvcCatalogRelatedRecordIDs.
- The SvcCatalogRelatedRecordID has the type Text Collection.
- Values generated from SvcCatalogRelatedRecordID are valid Salesforce record IDs of supported objects.

Catalog requests can be tracked using the SvcCatalogRequestID input variable, which fills in as a catalog request executes. You can reference the SvcCatalogRequestID in cases, or use it to track the status of incomplete catalog requests. You can view the status of an initialized request. The three statuses for an initialized catalog request are Request Created, Execution Started, and Execution Completed.

Both standard and custom objects can support catalog requests, but the supporting object has to be able to be the target of a custom lookup relationship. The relationship between the request and the object is defined in the underlying screen flow of the fulfillment related to the catalog item the request is based on.

Additional user questions with an attachment type become related to the request and its related items via a ContentDocumentLink record.

You can share catalog requests across users in the same Salesforce org. You must have the correct permission sets to view shared catalog requests.

#### See Also

- [_Salesforce Help_: Sharing Settings](https://help.salesforce.com/s/articleView?id=platform.managing_the_sharing_model.htm&type=5&language=en_US)