---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d987beed73e583fdbf4f4ff647d99c770c8c44fdfe2602592c183cabee663cae
title: Deactivating a Push Topic
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-streaming/guides/api-streaming/using/pushtopics/deactivating-pushtopic.md
canonical_url: https://developer.salesforce.com/docs/platform/api-streaming/guide/deactivating-pushtopic.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 94c8620043ae26433ff62472d71ee20423c8e3c914b998bfb63f4db7c9181994
products:
  - Salesforce Platform
---

# Deactivating a Push Topic

You can temporarily deactivate a PushTopic, rather than deleting it, by setting the `isActive` field to false.

-   To deactivate a PushTopic by Id, execute the following Apex code:

    ```apex
    PushTopic pt = new PushTopic(Id='0IFD0000000008jOAA', IsActive = false);
    update(pt);
    
    ```


