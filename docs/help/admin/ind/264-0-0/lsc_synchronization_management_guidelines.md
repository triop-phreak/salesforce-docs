---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d9763e84504a282d26c388147f9f70eee96682a9a0265765f094a4dcf07febbc
title: Life Sciences Cloud Mobile App Sync Best Practices
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_synchronization_management_guidelines.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_synchronization_management_guidelines.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 565782adf733ba28d21023d54c0afb072a53c4e93a296800d939fca358172b7b
description: Optimize sync performance and secure data in the Life Sciences Cloud mobile app. Configure DbSchema settings to control what data downloads to mobile devices, set appropriate sharing settings, and monitor sync transactions daily.
products:
  - Life Sciences
release: "264"
---
# Life Sciences Cloud Mobile App Sync Best Practices

Optimize sync performance and secure data in the Life Sciences Cloud mobile app. Configure DbSchema settings to control what data downloads to mobile devices, set appropriate sharing settings, and monitor sync transactions daily.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## Select Objects to Sync

Life Sciences Customer Engagement includes several objects that are preconfigured to download data to the Life Sciences Cloud mobile app. Each object has an active DbSchema setting named with the prefix `DbSchema_`. To access these settings from the Admin Console, select **Mobile**, and then select **Object Metadata Cache Configuration**.

Each DbSchema record increases sync time. To prevent data transfer for an object that users don't need on the mobile app, open the associated DbSchema record and deselect **Is Active**. Keep the DbSchema records that the mobile app requires active.

## Grant Access to the Correct Data

Optimize sync performance by making sure that the right users can access the right data.

- On each DbSchema record, set the **Assignments** field with only the profiles that require access to the object on the mobile app. Avoid assigning all profiles when a subset is sufficient.
- In org-wide defaults, set the sharing model for objects that sync regularly from the mobile app to Salesforce to **Private**. Private sharing improves query performance and speeds up sync.
- Remove access to objects and fields that users don't require, especially Long Text Area fields, which increase the sync payload size.

## Improve DbSchema and Sync Performance

Every DbSchema record includes a WHERE clause. The fewer records returned by the query, the faster both the initial full sync and delta sync complete. Filtering is especially important for high-volume transactional objects such as visits and public read-only objects such as contact point addresses. For small-volume objects where all records sync to the user's device, omit artificial filters. Sharing rules limit what users see, making other filters optional.

For account-related objects, use this Salesforce Object Query Language (SOQL) filter pattern to download only the accounts available in the sales rep's territory.

```
ParentId IN (SELECT AccountId FROM ProviderAcctTerritoryInfo WHERE IsAvailableOffline = true AND Territory2.Id = '{USER.TERRITORYID}')
```

To control which accounts are available in the mobile app, use the Available Offline field on the provider account territory information object. By default, this field is enabled when a provider account territory information record is created. To exclude specific accounts from the mobile app, create a custom process to set Available Offline to false.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Associate every account record with a healthcare provider record to create a corresponding provider account territory information record. Accounts without a healthcare provider association are excluded from territory-based sync filters, which can cause missing data or degraded performance in the Life Sciences Cloud mobile app.

For optimal sync performance, target these account volume thresholds:

- Up to 5,000 accounts with three months of related activity
- Up to 3,000 accounts with six months of related activity

These values serve as starting guidelines. Customer requirements vary based on overall data volumes and business needs.

## Optimize Attachment Sync

On each DbSchema record, select an **Attachment Download Method** only if the object requires attachments on mobile devices. Life Sciences Customer Engagement supports the content document object for mobile attachments. Standard Salesforce attachments aren't supported.

For DbSchema records that sync attachments, scope the WHERE clause by parent type and limit the time period so that the object doesn't exceed 100,000 records. After you update the clause, create a metadata cache.

## Analyze WHERE Clauses with the Query Plan Tool

Use the Query Plan tool to analyze selectivity, index usage, and the cost of SOQL filters. The Query Plan tool helps you to write efficient WHERE clauses that avoid full table scans and improve query performance.

## Update the Delta Sync Date Field

On each DbSchema record, in the Delta Sync Data Field field, select **System Modstamp** instead of **Last Modified Date**. The System Modstamp field is indexed, which makes delta sync queries faster. Because the Last Modified Date field isn't indexed, it can slow queries and cause intermittent timeouts as data volumes grow.

## Update Triggers

For objects that sync to the Life Sciences Cloud mobile app, avoid long-running SOQL queries in triggers. Long queries during sync can cause timeouts and transaction errors. For post-trigger calculations and functions, use platform events.

## Control Sync Settings

To optimize performance, set the recommended values for mobile sync settings and sync processor settings. See [Configure Mobile Sync Settings](https://help.salesforce.com/s/articleView?id=ind.lsc_synchronization_management_configure_mobile_sync_settings.htm&release=264.0.0&type=5 "Set the mobile sync settings at the org default or user profile level to determine the record synchronization details.") and [Configure Sync Processor Settings](https://help.salesforce.com/s/articleView?id=ind.lsc_synchronization_management_configure_sync_processor_settings.htm&release=264.0.0&type=5 "Define comprehensive guidelines for managing records throughout their lifecycle. Descriptive record handling rules help to ensure regulatory compliance and are crucial for data integrity, efficient information management, and risk mitigation.").

## Monitor Sync Transactions

Review sync transactions daily in the Admin Console. See [Manage Sync Transactions](https://help.salesforce.com/s/articleView?id=ind.lsc_synchronization_management_transactions.htm&release=264.0.0&type=5 "View completed synchronization records and manually update or retry synchronization transactions in the Synchronization Admin Console.").

Investigate all transactions that remain in the New status for more than one day. When a transaction's **Ready to Process** toggle is set to No, review these readiness indicators to understand the cause.

- If the **Missing Items** toggle or the **Excess Items** toggle is set to Yes, there's a synchronization issue.
- If the **Pending** toggle is set to Yes but there are no missing or excess items, wait for the next sync and confirm that the Pending toggle changes to No.

If a user's transactions remain in the New status, ask the user to [synchronize transactions manually](https://help.salesforce.com/s/articleView?id=ind.lsc_synchronization_management_synchronize_transactions_manually.htm&release=264.0.0&type=5 "Connect to Salesforce from the Life Sciences Cloud mobile app by using Wi-Fi or cellular data to create, update, and delete records. Background synchronization is indicated by an animated App Settings icon.").

## Address Sync Transaction Errors

When a transaction fails, find the cause before you retry it. Common causes include record locking and Salesforce limit errors, which often result from heavy load or code that handles records one at a time instead of in bulk. Validation rules, field-level uniqueness, and automation such as triggers and flows can also block a record from saving. Because different failures can cause the `SYNC_GENERIC` error code, check the log message to identify the cause.

After you fix the cause, retry the transaction from the Admin Console. Dependent transactions stay in the Waiting status until the failed transaction processes successfully or you cancel it.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:14.705882352941174%">
          <col style="width:17.64705882352941%">
          <col style="width:23.52941176470588%">
          <col style="width:44.11764705882352%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d211470e292">Error Cause</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d211470e295">Error Code</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d211470e298">What Happens</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d211470e301">Resolution</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Error Cause" class="slds-cell-wrap" style="vertical-align:top;" headers="d211470e292 ">Record locking</td>

            <td data-label="Error Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d211470e295 "><code>SYNC_GENERIC</code></td>

            <td data-label="What Happens" class="slds-cell-wrap" style="vertical-align:top;" headers="d211470e298 ">Two processes update the same record or shared parent record at the same
              time.</td>

            <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d211470e301 ">
              <p>Check the log message for <code>UNABLE_TO_LOCK_ROW</code>. Conflicting jobs
                report this error in their own logs.</p>
              <p>Reschedule flows, triggers, and batch jobs
                that update those records so that they don't run during sync windows.</p>
              <p style="margin-bottom:0;">In the
                sync processor settings, turn on <strong class="uicontrol">Retry sync for locked rows</strong>
                to keep trying locked rows instead of failing them.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Error Cause" class="slds-cell-wrap" style="vertical-align:top;" headers="d211470e292 ">Validation rule failures</td>

            <td data-label="Error Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d211470e295 "><code>SYNC_SAVE_FAILED</code></td>

            <td data-label="What Happens" class="slds-cell-wrap" style="vertical-align:top;" headers="d211470e298 ">A validation rule blocks the save. Validation rules can apply at the database
              level even when the UI doesn't enforce them. The rule message appears in
              <code>ExceptionLog</code>.
            </td>

            <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d211470e301 ">Read the rule message. Then update the mobile configuration to capture the
              required data before sync, or change the rule so that it doesn't apply to the sync
              user.</td>

          </tr>
          <tr class="">
            <td data-label="Error Cause" class="slds-cell-wrap" style="vertical-align:top;" headers="d211470e292 ">Processing timeouts</td>

            <td data-label="Error Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d211470e295 "><code>SYNC_SAVE_FAILED</code>, <code>SYNC_GENERIC</code></td>

            <td data-label="What Happens" class="slds-cell-wrap" style="vertical-align:top;" headers="d211470e298 ">A transaction exceeds the platform limit of 10 minutes.</td>

            <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d211470e301 ">
              <p>If a flow causes the timeout, move its heavy actions to a scheduled or
                asynchronous path and tighten its entry conditions.</p>
              <p style="margin-bottom:0;">If Apex causes the timeout,
                move long-running trigger, class, or callout logic to asynchronous processing,
                such as queueable or batch Apex.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Error Cause" class="slds-cell-wrap" style="vertical-align:top;" headers="d211470e292 ">Heap size exceptions</td>

            <td data-label="Error Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d211470e295 "><code>SYNC_SAVE_FAILED</code>, <code>SYNC_GENERIC</code></td>

            <td data-label="What Happens" class="slds-cell-wrap" style="vertical-align:top;" headers="d211470e298 ">A trigger or flow loads too much data into memory. The limit is 6 MB for
              synchronous processing and 12 MB for asynchronous processing.</td>

            <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d211470e301 ">
              <p>If a flow causes the exception, limit the records that it retrieves by updating
                Get Records filters, and don't loop over large collections.</p>
              <p style="margin-bottom:0;">If Apex causes the
                exception, use SOQL for-loops, mark large variables as <code>transient</code>,
                and query only the fields that you need.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Error Cause" class="slds-cell-wrap" style="vertical-align:top;" headers="d211470e292 ">CPU time limit exceptions</td>

            <td data-label="Error Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d211470e295 "><code>SYNC_SAVE_FAILED</code>, <code>SYNC_GENERIC</code></td>

            <td data-label="What Happens" class="slds-cell-wrap" style="vertical-align:top;" headers="d211470e298 ">Apex CPU time exceeds the limit of 10 seconds for synchronous processing or 60
              seconds for asynchronous processing.</td>

            <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d211470e301 ">
              <p>If a flow causes the exception, add entry conditions so that it runs less
                often, and remove loops that repeat queries or updates. </p>
              <p style="margin-bottom:0;">If Apex causes the
                exception, remove SOQL, DML, and nested loops from inside loops, and move heavy
                logic to asynchronous processing.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Error Cause" class="slds-cell-wrap" style="vertical-align:top;" headers="d211470e292 ">Non-bulkified code</td>

            <td data-label="Error Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d211470e295 ">None</td>

            <td data-label="What Happens" class="slds-cell-wrap" style="vertical-align:top;" headers="d211470e298 ">Non-bulkified code is the root cause of timeout, heap size, and CPU time limit
              errors. SOQL or DML inside a loop exhausts limits on transactions with multiple
              records.</td>

            <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d211470e301 ">Refactor the code to collect IDs, query one time outside the loop, and apply
              changes in a single bulk operation.</td>

          </tr>
        </tbody>
      </table>