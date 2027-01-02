---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9b4051376140ecd8119cdda51be50687ffc5c9165cd1d4598e799b4f715c477d
title: BulkApi2JobEvent (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/objects/sforce-api-objects-bulkapi2jobevent.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-bulkapi2jobevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 43e5f8fc588632961364d6af92dc8752f4339e700a1e334098581969cef5ab7d
products:
  - Salesforce Platform
---

# BulkApi2JobEvent (Beta)

Notifies subscribers of changes to the status of Bulk API 2.0 query jobs and provides URLs for downloading partial results. This object is available in API version 63.0 and later.

**note:** Bulk API V2 query standard platform events is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Diretctory](https://ptd.salesforce.com/?_ga=2.247987783.1372150065.1709219475-629000709.1639001992). Use of this pilot or beta service is at the Customer's sole discretion.

## Supported Subscribers

|Subscriber|Supported?|
|----------|----------|
|Apex Triggers| |
|Flows| |
|Processes| |
|Pub/Sub API|![Yes](https://developer.salesforce.com/media/platform-events/checkmark_16.png)|
|Streaming API (CometD)|![Yes](https://developer.salesforce.com/media/platform-events/checkmark_16.png)|

## Streaming API Subscription Channel

`/event/BulkApi2JobEvent`

## Event Delivery Allocation Enforced

Yes

## Fields

### `Type`

**Type:** picklist

**Description:** Required. The type of event, either `JOB_STATE` or `RESULT`.

### `JobIdentifier`

**Type:** string

**Description:** Required. The Bulk API 2 query job’s ID.

### `JobState`

**Type:** picklist

**Description:** Required. The Bulk API 2 query job’s status. Possible values are:

-   `Open`—Salesforce received the job request.
-   `UploadComplete`—The job is queued and ready to be processed.
-   `InProgress`—Salesforce is processing the job.
-   `JobComplete`—Salesforce finished processing the job request.
-   `Failed`—The job failed.
-   `Abort`—The job has been aborted. See [Abort a Query Job](https://developer.salesforce.com/docs/atlas.en-us.api_asynch.meta/api_asynch/query_abort_job.htm).

### `ResultType`

**Type:** picklist

**Properties:** Nillable

**Description:** The Bulk API 2 query job’s processing status, either `PARTIAL` or `FINAL`.

### `ResultUrl`

**Type:** string

**Properties:** Nillable

**Description:** The URL for retrieving the Bulk API 2 query job results.

