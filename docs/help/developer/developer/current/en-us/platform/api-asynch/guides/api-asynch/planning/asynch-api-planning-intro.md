---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 35a737b20687a0f566e1ab6373c3933d06e0e71da8deda7ca448feb5fde869e2
title: Plan Bulk Data Loads
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-asynch/guides/api-asynch/planning/asynch-api-planning-intro.md
canonical_url: https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-planning-intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5fbb228e330e6399a71c59869ec2ea0b1cf485a9546cfd69a3480962db3ad0c2
products:
  - Salesforce Platform
---

# Plan Bulk Data Loads

Bulk API performance depends on the type of data that you're loading, as well as any workflow rules and triggers associated with the objects in your batches. It's useful to understand the factors that determine optimal loading time.

-   **[General Guidelines for Data Loads](https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-planning-guidelines.md)**  


    For optimal processing time, consider these tips when planning your data loads. Always test your data loads in a sandbox organization first. Processing times can be different in a production organization.

-   **[Use Compression for Responses](https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-planning-compression.md)**  


    In API version 27.0 and later, Bulk API can compress response data which reduces network traffic and improves response time.


