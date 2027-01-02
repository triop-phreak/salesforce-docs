---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 110bad7b2fb55d53801ab6c6862b4295438251b73b8dbb116f54e34c3d68a2fc
title: Schema
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-asynch/guides/api-asynch/asynch-api-reference-schema.md
canonical_url: https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-reference-schema.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e29e4f0db164d0143d8c14802b28a8b2cd1f3397cdc5e7d1c4a5e36159dbdb3f
products:
  - Salesforce Platform
---

# Schema

The Bulk API service is described by an XML Schema Document (XSD) file.

You can download the schema file for an API version by using this URI:

**Web_Services_SOAP_endpoint_hostname**`/services/async/`**APIversion**/AsyncApi.xsd

For example, if you're working with version 68.0 of the Bulk API, the URI for a production org is in this format.

`https://MyDomainName.my.salesforce.com/services/async/68.0/AsyncApi.xsd`

You can find the My Domain name and My Domain login URL for your org on the My Domain page in Setup. Or, to get the hostname of your My Domain login URL in Apex, use the `getMyDomainHostname()` method of the `System.DomainCreator` class.

## Schema and API Versions

The schema file is available for API versions earlier than the current release. You can download the schema file for API version 18.0 and later. For example, if you want to download the schema file for API version 31.0, use this URI:

`https://MyDomainName.my.salesforce.com/services/async/31.0/AsyncApi.xsd`

**See Also**  


-   [JobInfo](https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-reference-jobinfo.md)
-   [BatchInfo](https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-reference-batchinfo.md)
-   [Errors](https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-reference-errors.md)

