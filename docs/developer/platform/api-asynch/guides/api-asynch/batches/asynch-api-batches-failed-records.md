---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 420e60d6ff225c7c09f6bfdc031fc2a432ce065c645c9de9492e927d5d037520
title: Handle Failed Records in Batches
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-asynch/guides/api-asynch/batches/asynch-api-batches-failed-records.md
canonical_url: https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-batches-failed-records.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6665dd9f8d6532eb82745f792c5b0a292b6e4008598b92c0ff6ee383d5dd0ed3
products:
  - Salesforce Platform
---

# Handle Failed Records in Batches

A batch can have a `Completed` state even if some or all of the records failed. If a subset of records failed, the successful records aren't rolled back. Likewise, even if the batch has a `Failed` state or if a job is aborted, some records could have completed successfully.

When you get the batch results, it's important to look at the `Success` field for each result row to ensure that all rows were processed successfully. If a record wasn’t processed successfully, the `Error` column includes more information about the failure.

To identify failed records and log them to an error file:

1.  Wait for the batch to finish processing. See [Get Information for a Batch](https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-batches-get-info.md) and [Interpret Batch State](https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-batches-interpret-status.md).
2.  [Get the batch results](https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-batches-get-results.md).

    This sample CSV batch result shows an error for the last record because the `LastName` field was missing:

    ```nolang
    "Id","Success","Created","Error"
    "003D000000Q89kQIAR","true","true",""
    "003D000000Q89kRIAR","true","true",""
    "","false","false","REQUIRED_FIELD_MISSING:Required fields are missing: [LastName]:LastName --"
    ```

3.  Parse the results for each record:

    1.  Track the record number for each result record. Each result record corresponds to a record in the batch. The results are returned in the same order as the records in the batch request. It's important to track the record number in the results so that you can identify the associated failed record in the batch request.
    2.  If the `Success` field is `false`, the row wasn’t processed successfully. Otherwise, the record was processed successfully, and you can proceed to check the result for the next record.
    3.  Get the contents of the `Error` column.
    4.  Write the contents of the corresponding record in the batch request to an error file on your computer. Append the information from the `Error` column. If you don't cache the batch request that you submitted, you can [retrieve the batch request](https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-batches-get-request.md) from Salesforce.

After you examine each result record, you can manually fix each record in the error file and submit these records in a new batch. To check that each record processed successfully, repeat the previous steps.

**See Also**  


-   [Add a Batch to a Job](https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-batches-create.md)
-   [Errors](https://developer.salesforce.com/docs/platform/api-asynch/asynch-api-reference-errors.md)
-   [Limits](https://developer.salesforce.com/docs/platform/api-asynch/asynch-api-concepts-limits.md)

