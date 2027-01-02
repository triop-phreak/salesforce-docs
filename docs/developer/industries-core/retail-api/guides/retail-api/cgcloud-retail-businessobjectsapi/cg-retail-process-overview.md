---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8247b24c947be20ebe71866f1448fb15721aa41b77790b5176121c0972e44e4e
title: Process Configuration Settings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/cgcloud-retail-businessobjectsapi/cg-retail-process-overview.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/cg-retail-process-overview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5014af18d51614c79fc6765ca569e634b1d8b14458c41efd1acae71b5574041b
products:
  - Consumer Goods
---

# Process Configuration Settings

When executing BO API process, the system reads the following configuration values from System Setting Custom setting in order to define it’s behavior.

-   Maximum number of retries

    -   Setting Name: BO_API_Max_Retries
    -   Default Value: 10
    -   Minimum: 0
    -   Maximum: 100
    -   Description: When a DML Row Locking error is detected when processing a record, the system will automatically retry the operation. This value defines how many times the retry will happen before setting the record as errored.
-   Retry Max Delay

    -   Setting Name: BO_API_Retry_Max_Delay
    -   Default Value: 8
    -   Minimum: 0
    -   Maximum: 10
    -   Description: When retrying the processing of a record, in order to prevent additional Row Locking errors, the system will delay the execution of the Queueable job by a random delay between 0 minutes and the Retry Max Delay setting value. This is used to reduce the amount of parallel processed records.
-   Initial Job Max Delay

    -   Setting Name: BO_API_Initial_Max_Delay
    -   Default Value: 0
    -   Minimum: 0
    -   Maximum: 10
    -   Description: When processing a record for the first time (not a retry), defines the maximum delay added to this record. By default, initial job will have no delay
-   Retry on Rate Limit error.

    -   Setting Name: BO_API_Retry_on_Rate_Limit_Error
    -   Default Value: true
    -   Available values: false, true
    -   Description: If enabled, when processing a record, if the system detects an API Rate Limit error from Hyperforce, the processing will be retried following the same pattern as if the record had a Row Locking exception.

