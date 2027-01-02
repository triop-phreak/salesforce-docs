---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5678cdf19fca6b59689ddab2992f9c977d6f9fcfba9599745f713a78dbc4b042
title: Process Result
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/responses/connect-responses-process-result.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-responses-process-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9edd93bd521a557bdd822be184d247990a975957919c5f7a6406a5358e62cdec
products:
  - Loyalty Management
---

# Process Result

Output representation of results of the processed Transaction Journals records.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`memberPointsBalance`|[Member Points Balance](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-responses-member-points-balance.md)[]|List of member currencies for which points balance has changed based on the Transaction Journal records that are created.|Small, 54.0|54.0|
|`transactionJournalResult`|[Transaction Journal Result](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-responses-transaction-journal-result.md)[]|Details of the Transaction Journal records that are created.|Small, 54.0|54.0|

