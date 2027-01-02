---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2e002b5d5a69cb5806190761137a3a350750e3dc2b98126cfde9b74bf6cb1785
title: Resources
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/retail-connect-apis-resources.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/retail-connect-apis-resources.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 228b373ebb4b1fe45b5fc646cb468674e8d10f291ec8f584a6cbe8750c6c12c6
products:
  - Consumer Goods
---

# Resources

Here’s a list of Consumer Goods Business API resources.

-   **[Recommendation Decisions](https://developer.salesforce.com/docs/industries/retail-api/guide/resources/connect-resources-recommendation-decisions.md)**  


    Save visit or task recommendation decisions.

-   **[Promotion Import Status](https://developer.salesforce.com/docs/industries/retail-api/guide/resources/connect-resources-get-promotion.md)**  


    An import started with `BEGIN_PROMOTION_IMPORT` can be monitored with this endpoint. It takes the import ID and returns the status of the number of promotions. The import process will be complete, after all the promotions have been moved to either `Calculated` or `Error` status.

-   **[Ingest Promotions](https://developer.salesforce.com/docs/industries/retail-api/guide/resources/connect-resources-ingest-promotions.md)**  


    This endpoint receives the promotions payload that must be processed. The system import promotions, creates and updates them, and triggers the promotion calculation. The status of the import can be monitored with the `GET_PROMOTION_IMPORT_STATUS `endpoint.

-   **[Begin Promotion Import](https://developer.salesforce.com/docs/industries/retail-api/guide/resources/begin-promotion-imports.md)**  


    This endpoint initializes a promotion import from an external system. You can group a set of promotions using the import ID, retrieved by thie end point. This endpoint announces that the import contains a specified number of promotions to be processed. The system can import the promotions, create, and update them, and trigger a promotion calculation for the given promotions. The status of the import can be monitored with the `GET_PROMOTION_IMPORT_STATUS` endpoint.


