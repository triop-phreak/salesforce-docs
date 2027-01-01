---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5345847c0acd49264009c029d2063c64793c14c1eaa79aff508670263fdc7f43
title: Recalculate Rollup by Lookup Summaries with Apex (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_recalculate_rbl_with_apex.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_recalculate_rbl_with_apex.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c51190e5f1b6e712c90bdf17366b861f7a06f89b258329b6a79e51c941b146d2
description: Use Apex code to recalculate rollup by Lookup summaries.
products:
  - Financial Services
release: "264"
---
# Recalculate Rollup by Lookup Summaries with Apex (Managed Package)

Use Apex code to recalculate rollup by Lookup summaries.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_managedpackage_icon.png) _This is a Financial Services Cloud managed package feature._

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note To recalculate rollup summaries for a small subset of data, either modify the underlying Financial Accounts or modify the Account Contact relationship.

To recalculate the Rollup by Lookup (RBL) summaries by using Apex code.

1. Call a global class with the global constructor RollupRecalculationBatchable through Apex code.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note When running the RBL rules through Apex code, your list must not:
    
    - Be null or empty
    - Contain inactive, invalid, or duplicate RBL configuration IDs
2. Create a list of IDs of your active Rollup By Lookup Configuration objects in the order that you want them to run.
3. Create an instance of RollupRecalculationBatchable, and pass your list of IDs to it.
4. Execute the batch job with Database.executeBatch. After you execute this batch job, future rollups are automatically executed.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_important.png)
    
    Important If this batch job runs automatically (for example, by using System.schedule), the job doesn't run if the user who scheduled it is deactivated. Salesforce doesn't show an error or send an alert, so RBL summaries can silently stop refreshing. Assign scheduled jobs to an active user, and review them after you deactivate a user.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_example.png)

Example

Here’s a sample Apex code:

```java
// Create your list of IDs
List<Id> rollupsToRun = new List<Id>();
List<FinServ__RollupByLookupConfig__c> queriedRollups = [SELECT Id FROM FinServ__RollupByLookupConfig__c WHERE FinServ__Active__c = true];
for (FinServ__RollupByLookupConfig__c rollup : queriedRollups) {
rollupsToRun.add(rollup.Id);
}

// Create an instance of RollupRecalculationBatchable
FinServ.RollupRecalculationBatchable job = new FinServ.RollupRecalculationBatchable(rollupsToRun);

// Run the rollups
Database.executeBatch(job);
```

#### See Also

- [_Apex Developer Guide_ : Batch Apex](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_batch.htm)