---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f0abe327987813adc7ad9bc53c10b43569dcbfff467e969f61cddd9859849be5
title: Scheduling Jobs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/cgcloud-tpm-apis/cgtpm-scheduling-jobs.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/cgtpm-scheduling-jobs.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7edec4fa26ede261befcdb854ed1278015c8c472b8ecf7c055263c470a9ad82d
products:
  - Consumer Goods
---

# Scheduling Jobs

Most of the scheduling job endpoints use the Job Chain Process Flow.

The Job Chain Process Flow provides a solution for the execution of several workers (jobs) that have dependencies between them. For example, one job requires the completion of another job before beginning its execution.

## Worker Configuration (jobThreads)

Most scheduling endpoints accept a jobThreads parameter (or use the JobThreads property of the Job class) that controls the number of parallel workers the off-platform processing service uses to process the scheduled job items.

**Important:** Setting this parameter correctly can have a significant impact on batch processing throughput and duration.

|Setting|Value|
|-------|-----|
|Default (when omitted)|5 workers|
|Maximum on production and full copy sandbox orgs|25 workers|
|Maximum on other sandbox orgs|3 workers|

**Recommendation:** Always set jobThreads to 25 to maximize throughput. The processing service automatically caps the value to the environment's configured maximum (25 on production and full copy sandbox orgs, 3 on other sandbox orgs), so setting 25 is always safe.

The effective number of workers is: min(jobThreads, environment maximum, number of job items).

## The Job Class

Several scheduling endpoints use the \<namespace>.Job class to pass job parameters. This global Apex class contains the following properties:

|Property|Type|Description|Required|
|--------|----|-----------|--------|
|JobChainName|String|Unique name identifying the job chain. Typically includes a timestamp for uniqueness (e.g., 'TPM_Calculation_Chain\_' + Datetime.now().getTime()).|Yes|
|JobName|String|Name of the specific job within the chain (e.g., 'PromotionCalculation', 'AccountPlanCalculationBasic').|Yes|
|BatchChainType|String|Type of the batch chain. Default: 'default'.|No|
|JobThreads|Integer|Number of parallel workers. Default: 5 (applied by the backend if not set). Maximum: 25 (production and full copy sandbox) / 3 (other sandboxes). Recommended value: 25.|No (but strongly recommended)|
|JobModes|List\<String>|Processing modes for the job.|No|
|Extra|Map\<String, Object>|Additional job properties.|No|

**Example:**


```nolang
<namespace>.Job job = new <namespace>.Job();
job.JobChainName = 'TPM_Calculation_Chain_' + Datetime.now().getTime();
job.JobName = 'AccountPlanCalculationBasic';
job.BatchChainType = 'default';
job.JobThreads = 25; // Recommended: use maximum available workers for optimal throughput
```

-   **[Abort a Job Chain](https://developer.salesforce.com/docs/industries/retail-api/guide/cgtpm-abort-job-chain.md)**  


    Stops the running job chain worker for a sales org.

-   **[Begin Job Scheduling Transaction](https://developer.salesforce.com/docs/industries/retail-api/guide/cgtpm-begin-job-sch-transaction.md)**  


    Begin a scheduling transaction for a job in a job chain. The job either starts an open transaction (if the number of job items is not announced) that must be explicitly committed to, or communicates the expected number of job items to the off-platform system.

-   **[Commit Job Scheduling Transaction](https://developer.salesforce.com/docs/industries/retail-api/guide/cgtpm-commit-job-sch-transaction.md)**  


    Explicitly commit an open scheduling transaction for a job in a job chain.

-   **[Schedule Account Plan Calculation](https://developer.salesforce.com/docs/industries/retail-api/guide/cgtpm-schedule-account-plan-calculation.md)**  


    Schedule calculation for account plans for the given account plan IDs, category IDs, and time range for a given KPI collection.

-   **[Schedule Account Plan Calculation V2](https://developer.salesforce.com/docs/industries/retail-api/guide/cgtpm-schedule-account-plan-calculation-v2.md)**  


    Schedules the calculation of account plans. Batch chains support editable account plans. It can schedule up to 500 account plan IDs for calculation.

-   **[Schedule Account Plan Category Calculation](https://developer.salesforce.com/docs/industries/retail-api/guide/cgtpm-schedule-account-plan-category-calc.md)**  


    Schedules one or multiple account plan categories for batch calculation. It accepts up to 1000 account plan categories and schedules them for calculation.

-   **[Schedule Adhoc Promotion Calculation](https://developer.salesforce.com/docs/industries/retail-api/guide/cgtpm-schedule-adhoc-promotion-calc.md)**  


    Schedules one promotion for off-platform calculation in an ad-hoc transaction.

-   **[Schedule Fund Calculation](https://developer.salesforce.com/docs/industries/retail-api/guide/cgtpm-schedule-fund-calc.md)**  


    Enqueues a given list of funds for batch calculation. The calculation result is transferred back to Salesforce via the KPI Upload once the calculation is finished.

-   **[Schedule Global Account Product List](https://developer.salesforce.com/docs/industries/retail-api/guide/cgtpm-schedule-global-account-prod-list.md)**  


    Schedules a job to update the global account product list.

-   **[Schedule Promotion Calculation](https://developer.salesforce.com/docs/industries/retail-api/guide/cgtpm-schedule-promotion-calc.md)**  


    Enqueues promotion jobs for batch calculation based on the promotion IDs.

-   **[Schedule Rate Based Funding Calculation](https://developer.salesforce.com/docs/industries/retail-api/guide/cgtpm-schedule-rate-based-funding-calc.md)**  


    Schedules a collection of Rate Based Funding (RBF) Objects for calculation.

-   **[Schedule Reorganization](https://developer.salesforce.com/docs/industries/retail-api/guide/cgtpm-schedule-reorganization.md)**  


    Performs off-platform data cleanup and reorganization. Promotions in Salesforce that are deleted, inactive, or cancelled are removed from off-platform data. Additionally, softly deleted measure data is hard deleted.

-   **[Schedule SF Data Sync](https://developer.salesforce.com/docs/industries/retail-api/guide/cgtpm-schedule-sfdata-sync.md)**  


    Schedules a data sync from Salesforce to the off-platform database.


