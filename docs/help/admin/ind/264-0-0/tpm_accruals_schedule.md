---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c2baa3f3b2464f4b67496a9283e39a772fa9cd6942bb1088fa92af826b5aacf3
title: Schedule Accruals
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_accruals_schedule.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_accruals_schedule.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3108fa7cd53a57728c351ff2d7ff0fe369d0fbe8ed1065921efd2308b384144f
description: To trigger the accrual calculation process chain, schedule the Accrual Process Chain class.
products:
  - Consumer Goods
release: "264"
---
# Schedule Accruals

To trigger the accrual calculation process chain, schedule the Accrual Process Chain class.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Trade
                Promotion Management, Data Cloud, and CRM Analytics are enabled</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d119396e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d119396e66 ">To schedule accruals:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d119396e66 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

To schedule the Accrual Process Chain, run this code: cgcloud.ScheduleTPMAccrualProcessChain c = new cgcloud.ScheduleTPMAccrualProcessChain(Date.today(), new List<string>{'0001'}, 'full'); c.execute(null);

The class initiates the operations in this order.

- Accrual Rule Extract Worker: Extracts accrual rules from tactics, generates CSV files, and uses the Data Cloud Ingestion API to move the files to the tpm-accrualrule\_ingest data lake object (DLO).
- TPM\_DATA\_TO\_ACCRUAL\_ENGINE: Transforms TPM data into the accrual engine's ingest DLOs (accrualinput\_ingest, accrualrule\_ingest, and accrualclaim\_ingest).
- ACCRUAL\_DELTA\_CALCULATION: Calculates changes from ingested inputs and routes claims and existing accrual outputs for the next step.
- ACCRUAL\_RULE\_PROCESSING: Applies accrual rule mechanics, generates accrual output records, and processes closed accrual rules.
- TPM\_ACCRUAL\_OUTPUT\_DECORATION: Enriches the accrual output records with other TPM context for reporting.
- TPM\_CALCULATE\_TACTIC\_FUND\_LIABILITY\_USING\_ACCURALS: Shows the liability accrued in the Tactic-Fund card of a promotion.

For more information, see [ScheduleTPMAccrualProcessChain Class](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/global_tpm_accrual_process.htm).