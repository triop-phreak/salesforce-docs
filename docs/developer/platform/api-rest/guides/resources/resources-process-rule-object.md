---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dcedbb26296e1226c891799d2daa5e61adb4ecc9fd914b162223dece7ae7f6c1
title: Process Rule for an sObject
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-rest/guides/resources/resources-process-rule-object.md
canonical_url: https://developer.salesforce.com/docs/platform/api-rest/guide/resources-process-rule-object.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1bccb04e6bf49b5f1c29db46a002a5a8af92e0d95d35201b8772a799b8d64525
products:
  - Salesforce Platform
---

# Process Rule for an sObject

Accesses an active workflow rule for an sObject. Use the GET method to retrieve the record or fields. Use the HEAD method to retrieve information in HTTP headers. Use the POST method to trigger the workflow rule.

Cross-object workflow rules can’t be invoked using REST API.

To access all workflow rules, use the [Process Rules](https://developer.salesforce.com/docs/platform/api-rest/guide/resources-process-rules.md) resource. To access a specific workflow rule that is associated with a specific sObject, use the [Process Rule List for an sObject](https://developer.salesforce.com/docs/platform/api-rest/guide/resources-process-rules-object.md) resource.

-   **[Get a Process Rule for an sObject](https://developer.salesforce.com/docs/platform/api-rest/guide/resources-process-rule-object-get.md)**  


    Gets the fields of a specific workflow rule for a specific sObject.

-   **[Trigger a Process Rule for an sObject](https://developer.salesforce.com/docs/platform/api-rest/guide/resources-process-rule-object-post.md)**  


    Triggers an active workflow rule regardless of the evaluation criteria.

-   **[Return HTTP Headers for a Process Rule of an sObject](https://developer.salesforce.com/docs/platform/api-rest/guide/resources-process-rule-object-head.md)**  


    Returns only the headers that are returned by sending a GET request to the process rules resource for a specific process rule of an sObject. This gives you a chance to see returned header values of the GET request before retrieving the content.


