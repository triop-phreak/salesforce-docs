---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fa2ea113cc749f8eff0b033cf4798fde2d811531b296009c6cbaed879e61ad49
title: Change Events for Fields
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/change-data-capture/guides/change-data-capture/change-events-for-fields.md
canonical_url: https://developer.salesforce.com/docs/platform/change-data-capture/guide/change-events-for-fields.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3da5b7499bfe70615d2a791527a39a25da8cc456fa917a526caa31cf87bc0c0d
products:
  - Salesforce Platform
---

# Change Events for Fields

Learn about the change event characteristics for fields.

-   **[Sending Data Differences for Fields of Updated Records](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-data-diff.md)**  


    To reduce the event payload size and improve performance, Salesforce sometimes sends data differences of updated text values. For large text fields, such as Description or Long Text Area fields that contain at least 1,000 characters, only the data differences might be sent. Data differences use the unified diff format.

-   **[Change Events for Custom Field Type Conversions](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-field-conversions.md)**  


    When you change the type of a custom field, a change event or gap event is generated for data changes for some conversions. Other conversions, such as those that preserve or truncate field values, don't generate events.


