---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5e5e9911f6745bc8086e1134b87dc49597f403f6c755b4531de555eacb148e85
title: TransactionJournalBatchReconciler Apex Class
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_general_ledger_reconciler_batch_apex_class.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_general_ledger_reconciler_batch_apex_class.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 952d29d4b8c297b6d1ba42a1cbaac1f4c3d05f077a853623f803d34d871070be
description: Runs TransactionJournalReconciler in batches so you can reconcile large numbers of RTELs across batches.
products:
  - Revenue Cloud
release: "264"
---
# TransactionJournalBatchReconciler Apex Class

Runs TransactionJournalReconciler in batches so you can reconcile large numbers of RTELs across batches.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with<a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;language=en_US&amp;type=5#revenue_licenses_areas_and_features__billing_features_by_license" target="_blank">the Revenue Cloud Billing license</a>. Contact your Salesforce account executive for more information.</td></tr></tbody></table>

```
/**
 * Runs TransactionJournalReconciler in batches so that you can reconcile a large number of RTELs without hitting Apex governor limits. Deploy TransactionJournalReconciler first.
 *
 * The credit and debit sides of a journal are always reconciled together, even when they land in different batches. Any side whose partner isn't found is reported as unpaired.
 * Track progress in Setup > Apex Jobs. Final totals are written to the debug log.
 */
public with sharing class TransactionJournalBatchReconciler
        implements Database.Batchable<SObject>, Database.Stateful {

    private static final String TJ_GENERATION_CATEGORY = 'Transaction Journal Generation';

    // Limits how many error messages are kept in memory.
    private static final Integer MAX_ERRORS_KEPT = 200;

    private final Set<Id> rtelIds;

    // Sides waiting for their partner, keyed by shared identifier.
    private Map<String, List<Id>> pendingCredits = new Map<String, List<Id>>();
    private Map<String, List<Id>> pendingDebits = new Map<String, List<Id>>();

    private Integer errorLogsConsidered = 0;
    private Integer journalsParsed = 0;
    private Integer journalsInserted = 0;
    private Integer journalsFailed = 0;
    private Integer errorsTotal = 0;
    private List<String> skippedUniqueIdentifierBases = new List<String>();
    private List<String> errors = new List<String>();

    public TransactionJournalBatchReconciler() {
        this(null);
    }

    public TransactionJournalBatchReconciler(Set<Id> rtelIds) {
        this.rtelIds = rtelIds;
    }

    public Database.QueryLocator start(Database.BatchableContext bc) {
        if (rtelIds != null) {
            return Database.getQueryLocator([
                SELECT Id, Request
                FROM RevenueTransactionErrorLog
                WHERE Id IN :rtelIds
                  AND Category = :TJ_GENERATION_CATEGORY
                ORDER BY Id
            ]);
        }
        return Database.getQueryLocator([
            SELECT Id, Request
            FROM RevenueTransactionErrorLog
            WHERE Category = :TJ_GENERATION_CATEGORY
            ORDER BY Id
        ]);
    }

    public void execute(Database.BatchableContext bc, List<RevenueTransactionErrorLog> scope) {
        List<Id> readyToReconcile = new List<Id>();
        Set<String> touchedBases = new Set<String>();

        // Sort each RTEL into credit or debit. Anything else goes straight to the
        // reconciler, which reports it.
        for (RevenueTransactionErrorLog rtel : scope) {
            if (String.isBlank(rtel.Request)) {
                continue;
            }
            String uniqueId = readUniqueIdentifier(rtel.Request);
            Boolean isCredit = uniqueId != null && uniqueId.endsWithIgnoreCase('-CREDIT');
            Boolean isDebit = uniqueId != null && uniqueId.endsWithIgnoreCase('-DEBIT');
            if (!isCredit && !isDebit) {
                readyToReconcile.add(rtel.Id);
                continue;
            }
            String base = uniqueIdBase(uniqueId);
            touchedBases.add(base);
            Map<String, List<Id>> sideMap = isCredit ? pendingCredits : pendingDebits;
            if (!sideMap.containsKey(base)) {
                sideMap.put(base, new List<Id>());
            }
            sideMap.get(base).add(rtel.Id);
        }

        // Send a pair only once both its credit and debit sides have been found.
        for (String base : touchedBases) {
            if (pendingCredits.containsKey(base) && pendingDebits.containsKey(base)) {
                readyToReconcile.addAll(pendingCredits.remove(base));
                readyToReconcile.addAll(pendingDebits.remove(base));
            }
        }

        if (readyToReconcile.isEmpty()) {
            return;
        }

        TransactionJournalReconciler.Result r =
            TransactionJournalReconciler.reconcile(new Set<Id>(readyToReconcile));

        errorLogsConsidered += r.errorLogsConsidered;
        journalsParsed += r.journalsParsed;
        journalsInserted += r.journalsInserted;
        journalsFailed += r.journalsFailed;
        skippedUniqueIdentifierBases.addAll(r.skippedUniqueIdentifierBases);
        errorsTotal += r.errors.size();
        for (String err : r.errors) {
            if (errors.size() >= MAX_ERRORS_KEPT) {
                break;
            }
            errors.add(err);
        }
    }

    public void finish(Database.BatchableContext bc) {
        // Anything still waiting never found its partner.
        Set<String> unpaired = new Set<String>(pendingCredits.keySet());
        unpaired.addAll(pendingDebits.keySet());
        skippedUniqueIdentifierBases.addAll(unpaired);

        AsyncApexJob job = [
            SELECT Status, NumberOfErrors, JobItemsProcessed, TotalJobItems
            FROM AsyncApexJob
            WHERE Id = :bc.getJobId()
        ];

        System.debug(LoggingLevel.INFO,
            'TransactionJournalBatchReconciler: job status = ' + job.Status
            + ', batches = ' + job.JobItemsProcessed + '/' + job.TotalJobItems
            + ', batch failures = ' + job.NumberOfErrors
            + ', rtels considered = ' + errorLogsConsidered
            + ', journals parsed = ' + journalsParsed
            + ', processed successfully = ' + journalsInserted
            + ', failed again = ' + journalsFailed
            + ', unpaired skipped = ' + skippedUniqueIdentifierBases.size()
            + ', error messages = ' + errorsTotal
            + (errorsTotal > errors.size() ? ' (first ' + errors.size() + ' kept)' : ''));
        for (String base : skippedUniqueIdentifierBases) {
            System.debug(LoggingLevel.WARN, 'TransactionJournalBatchReconciler: unpaired ' + base);
        }
        for (String err : errors) {
            System.debug(LoggingLevel.ERROR, 'TransactionJournalBatchReconciler: ' + err);
        }
    }

    /** Reads UniqueIdentifier from the payload, or returns null if it can't be read. */
    private static String readUniqueIdentifier(String payload) {
        try {
            Map<String, Object> values = (Map<String, Object>) JSON.deserializeUntyped(payload);
            Object uniqueId = values.get('UniqueIdentifier');
            return uniqueId == null ? null : String.valueOf(uniqueId);
        } catch (Exception e) {
            return null;
        }
    }

    /** Removes the -CREDIT or -DEBIT suffix. */
    private static String uniqueIdBase(String uniqueIdentifier) {
        Integer lastDash = uniqueIdentifier.lastIndexOf('-');
        return lastDash > 0 ? uniqueIdentifier.substring(0, lastDash) : uniqueIdentifier;
    }
}
```