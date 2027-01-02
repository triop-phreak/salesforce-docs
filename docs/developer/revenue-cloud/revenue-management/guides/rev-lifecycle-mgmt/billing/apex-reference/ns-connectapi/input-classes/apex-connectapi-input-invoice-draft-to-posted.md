---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7db6aadbf655bfca1da2ad7cb3177cd7fcb4a387ad139933298fe0eee383da8b
title: ConnectApi.InvoiceDraftToPostedInputRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-invoice-draft-to-posted.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-connectapi-input-invoice-draft-to-posted.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 695131b88632af267cb306827098823f60bb75d88c048d5d7fea24d73d2ea524
products:
  - Revenue Cloud
---

# ConnectApi.InvoiceDraftToPostedInputRequest

Input representation of the details of the draft invoice that’s posted.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`correlationId`|String|Splunk correlation ID to track the messages that are related to the request and are logged in Splunk by the different services involved in the request. If the ID isn’t specified, the service creates a random Universally Unique Identifier (UUID).|Optional|62.0|
|`invoiceIds`|List\<`String`>|IDs of the invoice records in `Draft` status to be posted. You can post one draft invoice per API request.|Required|62.0|

