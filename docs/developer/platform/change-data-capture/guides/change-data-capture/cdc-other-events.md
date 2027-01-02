---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1e29c1ea1b43386c599facec5429e3c7ebd34d81325619ed2797008007204493
title: "Other Types of Change Events: Gap and Overflow Events"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/change-data-capture/guides/change-data-capture/cdc-other-events.md
canonical_url: https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-other-events.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fc8bda96f704bf7c8494b944b6cf2fbfa7e9b98e25e5869c7e543e48493e0e33
products:
  - Salesforce Platform
---

# Other Types of Change Events: Gap and Overflow Events

Other types of change events are provided to handle special situations, such as capturing changes not caught in the Salesforce application servers, or handling high loads of changes.

-   **[Gap Events](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-other-events-gap.md)**  


    Salesforce sometimes sends gap events instead of change events to inform subscribers about errors, or if it’s not possible to generate change events. A gap event contains information about the change in the header, such as the change type and record ID. It doesn’t include details about the change, such as record fields.

-   **[Overflow Events](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-other-events-overflow.md)**  


    To capture changes more efficiently, overflow events are generated for single transactions that exceed a threshold.


