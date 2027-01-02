---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 01da733293f2f9afd2eabe481f9870e012d490b2e63c13eee953e10379061fb2
title: REST API Endpoints
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/cgcloud-realtime-reporting/rtr-api-endpoints.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/rtr-api-endpoints.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 82ad03050031c415aacab210b83db67c51ed6644a8a14351e92ef91c03e960e7
products:
  - Consumer Goods
---

# REST API Endpoints

This section describes the different REST API endpoints.

|Required Editions|
|-----------------|
|Available in: Lightning Experience in **Enterprise** and **Unlimited** Editions that have Consumer Goods Cloud Trade Promotion Management enabled.|

-   **[Abort Export Process](https://developer.salesforce.com/docs/industries/retail-api/resources/connect-resources-abort-export.md)**  


    Uses the POST method to set the state of a CSV export process to Aborted.

-   **[Get Measure Exports](https://developer.salesforce.com/docs/industries/retail-api/resources/connect-resources-fetch-status-scheduled-exports.md)**  


    Uses the GET method to retrieve the list of the exports scheduled for a particular period.

-   **[Triggering CSV Exports](https://developer.salesforce.com/docs/industries/retail-api/guide/rtr-triggering-csv-exports.md)**  


    Use the Triggering CSV Exports API to trigger CSV exports simultaneously. The CSV exports are generated asynchronously.

-   **[Checking Job Status](https://developer.salesforce.com/docs/industries/retail-api/guide/rtr-checking-job-status.md)**  


    Use the CSV Export Job Status API to get the status of the scheduled export. The API uses the csvGuid of the scheduled export as an input parameter.

-   **[Committing CSV Export](https://developer.salesforce.com/docs/industries/retail-api/guide/rtr-commiting-csv.md)**  


    Use the Commit CSV Export API to commit a specific csvGuid and take the related CSV as a new baseline for future delta exports. This means after this commit, the next delta export contains only those records in the KPIs that have been either added, changed, or deleted from the previous committed state.

-   **[Retrieving CSV Exports](https://developer.salesforce.com/docs/industries/retail-api/guide/rtr-retrieving-csv-exports.md)**  


