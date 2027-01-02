---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ff491d8469431ab87984aefd117c3ecd23ed7f57ddf9ee90e578ed75694478f8
title: Process Rules
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-rest/guides/resources/resources-process-rules.md
canonical_url: https://developer.salesforce.com/docs/platform/api-rest/guide/resources-process-rules.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b7eaa98238cbc07a87e4260cab45b72eaf8f77f6df689553cbf7ac3a7e7334aa
products:
  - Salesforce Platform
---

# Process Rules

Accesses a list of all active workflow rules. Use the GET method to retrieve records or fields. Use the HEAD method to retrieve information in HTTP headers. Use the POST method to trigger all active workflow rules.

To access all workflow rules that are associated with a specific sObject, use the [Process Rule List for an sObject](https://developer.salesforce.com/docs/platform/api-rest/guide/resources-process-rules-object.md) resource. To access a specific workflow rule that is associated with a specific sObject, use the [Process Rule for an sObject](https://developer.salesforce.com/docs/platform/api-rest/guide/resources-process-rule-object.md) resource.

Cross-object workflow rules can’t be invoked using REST API.

-   **[Get Process Rules](https://developer.salesforce.com/docs/platform/api-rest/guide/resources-process-rules-get.md)**  


    Gets all active workflow rules. This resource is available in REST API version 30.0 and later.

-   **[Trigger Process Rules](https://developer.salesforce.com/docs/platform/api-rest/guide/resources-process-rules-post.md)**  


    Triggers all active workflow rules. All rules associated with the specified ID are evaluated, regardless of the evaluation criteria. All IDs must be for records on the same object. This resource is available in REST API version 30.0 and later.

-   **[Return HTTP Headers for Process Rules](https://developer.salesforce.com/docs/platform/api-rest/guide/resources-process-rules-head.md)**  


    Returns only the headers that are returned by sending a GET request to the process rules resource. This gives you a chance to see returned header values of the GET request before retrieving the content. This resource is available in REST API version 30.0 and later.


