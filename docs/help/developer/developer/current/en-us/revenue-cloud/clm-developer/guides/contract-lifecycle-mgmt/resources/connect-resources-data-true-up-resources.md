---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0eef8c66b48caad31aa1bb824be8177c170fb01181406c3fc7e5a10a7b986d3f
title: Data True-Up Resources
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/resources/connect-resources-data-true-up-resources.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-resources-data-true-up-resources.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 481738c75d26a91dded6b6f04013ae57cce458f0b0d3a73e6a32165c8a1c4957
products:
  - Salesforce Contracts
---

# Data True-Up Resources

Keep contract documents and Salesforce records perfectly aligned by synchronizing token values between them. From the Microsoft 365 add-in, you can pull the latest data from Salesforce into the document or push the document changes back to the Salesforce record. This simple, two-way process ensures that your information is always consistent across both locations, preventing data mismatches.

The available resource is:

|Resource|Description|
|--------|-----------|
|[`/connect/content-link/load`](https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-resources-contentlink-load.md)|Fetches the content data for a specified reference ID or set of content link IDs.|
|[`/connect/content-link/data-sync`](https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-resources-contentlink-data-sync.md) (POST)|Synchronize and save the updated values for a specified reference ID and a set of content link IDs.|

-   **[Content Link Load (POST)](https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-resources-contentlink-load.md)**  


    Fetches the content data for a specified reference ID or set of content link IDs.

-   **[Data Sync (POST)](https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-resources-contentlink-data-sync.md)**  


    Synchronize and save the updated values for a specified reference ID and a set of content link IDs.


