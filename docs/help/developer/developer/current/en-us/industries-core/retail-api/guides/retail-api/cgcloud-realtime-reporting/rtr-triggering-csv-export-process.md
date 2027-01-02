---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7853b0efdab48626b1f605248eca4547565403b9afccd2fdb5c34d60392b13aa
title: Triggering the CSV Export Process
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/cgcloud-realtime-reporting/rtr-triggering-csv-export-process.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/rtr-triggering-csv-export-process.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2ca1fff73809c60648295bc50e297cf7dd5841f48348327e06b66aaefb0a8ff7
products:
  - Consumer Goods
---

# Triggering the CSV Export Process

The CSV export for a configured integration metadata report is triggered with endpoints provided by the RTR gateway. When the CSV export process is finished, the CSV file can be downloaded through the integration API endpoints.

|Required Editions|
|-----------------|
|Available in: Lightning Experience in **Enterprise** and **Unlimited** Editions that have Consumer Goods Cloud Trade Promotion Management enabled.|

-   **[Abort Export Process](https://developer.salesforce.com/docs/industries/retail-api/guide/apex-tpm-abort-export.md)**  


    Sets the state of a CSV export process to Aborted. When a CSV export process is running for a longer duration than expected, it consumes resources and blocks the scheduling of new exports. The following Abort Export code snippet unblocks the scheduling by aborting the export process.

-   **[Triggering CSV Export](https://developer.salesforce.com/docs/industries/retail-api/guide/rtr-triggering-csv-export.md)**  


    This Apex call expects the mandatory values of the business year, the actual name of the RTR report config record, and the sales org that must be exported.

-   **[Checking CSV Export Status](https://developer.salesforce.com/docs/industries/retail-api/guide/rtr-checking-csv-export-status.md)**  


    The next step is to check the status of this export.

-   **[Committing CSV Export](https://developer.salesforce.com/docs/industries/retail-api/guide/rtr-commiting-csv-export.md)**  


    This Apex call commits a full or delta CSV export.

-   **[Retrieving CSV Export](https://developer.salesforce.com/docs/industries/retail-api/guide/rtr-history-csv-export.md)**  


    You can fetch the history of the CSV export by making an Apex call.

-   **[Getting Access Token for the User](https://developer.salesforce.com/docs/industries/retail-api/guide/rtr-getting-access-token.md)**  

-   **[Getting CSV Full Export](https://developer.salesforce.com/docs/industries/retail-api/guide/rtr-getting-csv-full-export.md)**  

-   **[Getting CSV Delta Export](https://developer.salesforce.com/docs/industries/retail-api/guide/rtr-getting-csv-delta-export.md)**  

-   **[Get Measure Exports](https://developer.salesforce.com/docs/industries/retail-api/guide/apex-tpm-get-measure-export.md)**  


    Retrieves the list of the exports scheduled for a particular period. This list provides an overview of the scheduled exports and identifies the exports to be aborted.


