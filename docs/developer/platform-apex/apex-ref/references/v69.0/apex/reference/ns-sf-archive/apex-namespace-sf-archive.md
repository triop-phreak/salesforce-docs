---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bf99bb6a4088284a08a8e48ed86afdf9a3f4533840657eada0b89ff32d7cb14a
title: SF_Archive Namespace
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-sf-archive/apex-namespace-sf-archive.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-namespace-sf-archive.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a239a0a34a671b5cccfd6bbcc721eb7cc142872c03f8f3cd71392615941800f7
products:
  - Salesforce Platform
---

# SF_Archive Namespace

The `SF_Archive` namespace provides classes for testing Apex code that calls Archive Apex.

The following are the classes in the `SF_Archive` namespace.

-   **[ArchiverAccessor Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-sf-archive/archiveraccessor/apex-class-sf-archive-archiveraccessor.md#archiveraccessor-class)**  


    Provides access to Archive Apex. In tests, use `setMock()` to return a simulated response instead of making a live archive callout.

-   **[ArchiverAccessorResponse Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-sf-archive/archiveraccessorresponse/apex-class-sf-archive-archiveraccessorresponse.md#archiveraccessorresponse-class)**  


    Represents the response returned by Archive Apex methods. In tests, use the setter methods to build a simulated response for your mock to return.


