---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6a8aeeb168e23f2e7beeb75c6e6b4f767232061921e3d596e1548f450c273754
title: Update Batch Run Status Records After an Abort
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/cgcloud-tpm-apis/cgtpm-abort-job-chain-update-status.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/cgtpm-abort-job-chain-update-status.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bcb3cb84cac5fe91c39fa7fcb8a226ada77103a0e696b05edc30d3049878db4c
products:
  - Consumer Goods
---

# Update Batch Run Status Records After an Abort

Change the state of Batch Run Status records that stay in the Running state after an abort.

An abort does not update the Batch Run Status records of the stopped run. They stay in the `Running` state. This step is optional. CG Cloud does not do it for you.

The `Batch_State__c` field is a restricted picklist. Its values are `Running`, `Error`, `Done`, and `Fatal`. No value means aborted. The closest value for a stopped run is `Fatal`.

Run this update only after step 2 returns `200`.

## Which Records to Update

A job chain worker controls two kinds of records.

-   Job chain controller records have a `Batch_Name__c` value that starts with `ProcessQueueWorker_`.
-   Job records have a `Job_Name__c` value that starts with `JobChainWorker:`, such as `JobChainWorker:Promotions`.

The query uses two limits.

-   A created date limit. The batch reads only records created on or after the date that you choose. This keeps the batch from reading the full history.
-   An idle time limit. The batch reads only records whose `Last_Update_Date__c` is older than the number of minutes that you choose. A running job chain worker updates this field about once a minute, so a running chain is never changed.

The query does not filter by sales org. One job chain worker runs the chains of all sales orgs on a platform. After an abort, stale records can belong to any of those sales orgs.

## Apex Batch Class


```apex
public class JobChainAbortCleanupBatch implements Database.Batchable<SObject> {
    private final Datetime createdFrom;
    private final Datetime staleCutoff;

    public JobChainAbortCleanupBatch(Datetime createdFrom, Integer staleMinutes) {
        this.createdFrom = createdFrom;
        this.staleCutoff = System.now().addMinutes(-1 * staleMinutes);
    }

    public Database.QueryLocator start(Database.BatchableContext ctx) {
        return Database.getQueryLocator([
            SELECT Id
            FROM cgcloud__Batch_Run_Status__c
            WHERE cgcloud__Batch_State__c = 'Running'
              AND CreatedDate >= :createdFrom
              AND cgcloud__Last_Update_Date__c < :staleCutoff
              AND (cgcloud__Batch_Name__c LIKE 'ProcessQueueWorker%'
                   OR cgcloud__Job_Name__c LIKE 'JobChainWorker:%')
        ]);
    }

    public void execute(Database.BatchableContext ctx, List<cgcloud__Batch_Run_Status__c> scope) {
        for (cgcloud__Batch_Run_Status__c brs : scope) {
            brs.cgcloud__Batch_State__c = 'Fatal';
        }
        update scope;
    }

    public void finish(Database.BatchableContext ctx) {
        System.debug('JobChainAbortCleanupBatch finished.');
    }
}
```

The class uses the `cgcloud` namespace for objects and fields.

## Run the Batch

This example reads records created in the last 7 days. It updates records that were idle for more than 10 minutes.


```apex
Datetime createdFrom = System.now().addDays(-7);
Database.executeBatch(new JobChainAbortCleanupBatch(createdFrom, 10), 200);
```

