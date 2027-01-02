---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 38dcf34fdbd1cf556ea641154c3645360fc09e2c093394fee6c417eca5807698
title: Advanced Topics
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/ajax/guides/ajax/sforce-api-ajax-advanced.md
canonical_url: https://developer.salesforce.com/docs/platform/ajax/guide/sforce-api-ajax-advanced.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1676db051f6691fca9dd7478c0e47c536d6f079b425328316de5ef95bdb988dc
products:
  - Salesforce Platform
---

# Advanced Topics

This chapter contains information about advanced activities in the AJAX Toolkit.

-   **[QueryResultIterator](https://developer.salesforce.com/docs/platform/ajax/guide/sforce-api-ajax-queryresultiterator.md)**  


    Iterate over query results returned by the AJAX Toolkit without invoking `queryMore` and `queryLocator`.

-   **[Differences in Escaping Reserved Characters](https://developer.salesforce.com/docs/platform/ajax/guide/sforce-api-ajax-escape-char.md)**  


    If you have a single quote or backslash in a string literal, use two backslashes instead of one to escape it.

-   **[Working with Base64 Binary Encoded Strings](https://developer.salesforce.com/docs/platform/ajax/guide/sforce-api-ajax-base64issue.md)**  


    When working with Base64 encoded binary documents, access the document directly using the Id, rather than decoding Base64 in JavaScript.

-   **[Timeout Parameter for Asynchronous Calls](https://developer.salesforce.com/docs/platform/ajax/guide/sforce-api-ajax-timeout.md)**  


    If an asynchronous call does not complete in an appropriate amount of time, you can end the call. To do this, specify the `timeout` parameter in the callback section of any asynchronous call.

-   **[AJAX Proxy](https://developer.salesforce.com/docs/platform/ajax/guide/sforce-api-ajax-proxy.md)**  


    Some browsers don't allow JavaScript code to connect to external servers directly. Therefore, you may need to send requests through the AJAX proxy.


