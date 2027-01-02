---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4b3255ee14b7c2292bbbbfd96a0cafba04a0fb1133a6b0db0d68575440841a5e
title: Process Rule List for an sObject
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-rest/guides/resources/resources-process-rules-object.md
canonical_url: https://developer.salesforce.com/docs/platform/api-rest/guide/resources-process-rules-object.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fbc2e8a5952a9fe809b92905628ce9a3cbbf0f7a8d6bbea4d852897a7987397a
products:
  - Salesforce Platform
---

# Process Rule List for an sObject

Accesses a list of all active workflow rules for an sObject. Use the GET method to retrieve records or fields. Use the HEAD method to retrieve information in HTTP headers.

Cross-object workflow rules can’t be invoked using REST API.

To access all workflow rules, use the [Process Rules](https://developer.salesforce.com/docs/platform/api-rest/guide/resources-process-rules.md) resource. To access a specific workflow rule that is associated with a specific sObject, use the [Process Rule for an sObject](https://developer.salesforce.com/docs/platform/api-rest/guide/resources-process-rule-object.md) resource.

-   **[Get Process Rules for an sObject](https://developer.salesforce.com/docs/platform/api-rest/guide/resources-process-rules-object-get.md)**  


    Gets all active workflow rules for an sObject. This resource is available in REST API version 30.0 and later.

-   **[Return HTTP Headers for Process Rules of an sObject](https://developer.salesforce.com/docs/platform/api-rest/guide/resources-process-rules-object-head.md)**  


    Returns only the headers that are returned by sending a GET request to the process rules resource for all process rules of an sObject. This gives you a chance to see returned header values of the GET request before retrieving the content. This resource is available in REST API version 30.0 and later.


