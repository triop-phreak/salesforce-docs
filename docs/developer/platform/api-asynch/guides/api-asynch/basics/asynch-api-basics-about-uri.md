---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f0f9b50c10c9a07ad30cb428c7983f150163722767503a6f0e35f46c27aed652
title: About URIs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-asynch/guides/api-asynch/basics/asynch-api-basics-about-uri.md
canonical_url: https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-basics-about-uri.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6f1449804a7ab907c35b8ce04344e95b14a6e4fc5fa3c4c22087193fcd690904
products:
  - Salesforce Platform
---

# About URIs

You send HTTP requests to a URI to perform operations with Bulk API.

The URI where you send HTTP requests has this format:

https://Web_Services_SOAP_endpoint_hostame`/services/async/`APIversion/Resource_address

Think of the part of the URI through the API version as a base URI that’s used for all operations. The part after the API version (Resource_address) varies depending on the job or batch being processed. For example, if you're working with version 68.0 of Bulk API in a production org, your base URI would be `https://MyDomainName.my.salesforce.com/services/async/68.0`.

You can find the My Domain name and My Domain login URL for your org on the My Domain page in Setup. Or, to get the hostname of your My Domain login URL in Apex, use the `getMyDomainHostname()` method of the `System.DomainCreator` class.

**See Also**  


-   [Quick Start: Bulk API](https://developer.salesforce.com/docs/platform/api-asynch/jobs/asynch-api-jobs-intro.md)
-   [Work with Batches](https://developer.salesforce.com/docs/platform/api-asynch/batches/asynch-api-batches-intro.md)

