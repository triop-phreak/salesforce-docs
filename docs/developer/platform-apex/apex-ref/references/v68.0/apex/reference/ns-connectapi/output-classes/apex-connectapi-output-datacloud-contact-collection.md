---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 08ba2efc18e54b64f1a97f09b408fadd2f707e5f4c1fb21532443e9fa985b62c
title: ConnectApi.DatacloudContacts
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-datacloud-contact-collection.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-datacloud-contact-collection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 37dabf4f1ce8155a6ff2af3fc9b5d67d6b8bff8bcec2bec5e0b919949166a608
products:
  - Salesforce Platform
---

# ConnectApi.DatacloudContacts

Lists all contacts that were purchased in the specific order, page URLs, and the number of contacts in the order.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`contacts`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[`ConnectApi.DatacloudContact`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-datacloud-contact.md)>|A detailed list of purchased contacts.|32.0|
|`currentPageUrl`|String|URL to the current page of contacts.|32.0|
|`nextPageUrl`|String|Connect REST API URL identifying the next page, or `null` if there isn’t a next page.|32.0|
|`previousPageUrl`|String|URL to the previous page of contacts. This value is null if there is no previous page.|32.0|
|`total`|Integer|Number of contacts that are associated with this order. Can be greater than the number of contacts that are shown on a single page.|32.0|

