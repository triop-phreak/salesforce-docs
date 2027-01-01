---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f367a146d9c2e4da69471010c41250445c5440b1a6e320f842934861ed44d013
title: Sandbox Testing Recommendations for Consumer Goods Processing Service in Summer ’25
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_reference_updates_preview_sandbox.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_reference_updates_preview_sandbox.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bd2320db8fb83ebd04040e95e8cb893f84d7a6995b646a694735047507e9fbaf
description: With the changes introduced in Summer ’25, a few areas of the Consumer Goods Processing Service (CGPS) have changed. To make sure that these features work well in production, we recommend that you test them in your sandbox when the CGPS preview is available.
products:
  - Consumer Goods
release: "264"
---
# Sandbox Testing Recommendations for Consumer Goods Processing Service in Summer ’25

With the changes introduced in Summer ’25, a few areas of the Consumer Goods Processing Service (CGPS) have changed. To make sure that these features work well in production, we recommend that you test them in your sandbox when the CGPS preview is available.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
              Cloud is enabled</p>
          </td>

        </tr>
      </tbody>
    </table>

 
| Feature | Recommended Action |
| --- | --- |
| In v65, two new APIs are introduced. The Abort Export API unblocks the scheduling of new CSV Export processes by aborting the export jobs that are taking more time than expected. The Get Measure Exports API retrieves the list of the exports scheduled for a particular period. Also, API requests to these APIs can also be sent using an Apex code snippet. | Test integrations with this API through REST protocol and Apex Developer Console. |

 
| Feature | Recommended Action |
| --- | --- |
| In v64 the list of transactions from this integration API includes all available transactions in the organization. Previously, only the transactions of the logged-in user were returned.[Get a List of Transactions for a Time Period](https://developer.salesforce.com/docs/industries/rcgps-integration-service/references/rcgintsrvc-apis?meta=Get%2Ba%2BList%2Bof%2BTransactions%2Bfor%2Ba%2BTime%2BPeriod). | Test integrations with this API. |

 
| Feature | Recommended Action |
| --- | --- |
| New integration API to make promotions available in a sales organization. See [Get available promotions processed within CGCloud Processing Engine](https://developer.salesforce.com/docs/industries/rcgps-integration-service/references/rcgintsrvc-apis?meta=Get%2Bavailable%2Bpromotions%2Bprocessed%2Bwithin%2BCGCloud%2BProcessing%2BEngine). | Test integrations with this API. |
| Improved real-time reports to handle errors caused when your business year isn’t aligned with custom weeks. | For account plan weekly reports with custom periods, verify the number of periods or columns. |
| The new Get Manual Inputs integration API to retrieve the manual inputs for an account plan recorded as session data in Consumer Goods Processing Services (CGPS). See [Get Comparison of Manual Inputs for an Account Plan by Session ID](https://developer.salesforce.com/docs/industries/rcgps-integration-service/references/rcgintsrvc-apis?meta=Get%2BComparison%2Bof%2BManual%2BInputs%2Bfor%2Ban%2BAccount%2BPlan%2Bby%2BSession%2BID) and [Get Account Plan Category Manual Inputs by Session ID](https://developer.salesforce.com/docs/industries/rcgps-integration-service/references/rcgintsrvc-apis?meta=Get%2BAccount%2BPlan%2BCategory%2BManual%2BInputs%2Bby%2BSession%2BID&q=manual). | Test the APIs. |
| New DELETE Actuals API to delete ‌incorrect KPI values for promotions and tactics. See [Delete Promotion in Bulk on Weekly Basis](https://developer.salesforce.com/docs/industries/rcgps-integration-service/references/rcgintsrvc-apis?meta=Delete%2BPromotion%2Bor%2BTactic%2BActual%2BData%2Bin%2BBulk%2Bon%2Ba%2BWeekly%2BBasis), [Delete Promotion in Bulk on Daily Basis](https://developer.salesforce.com/docs/industries/rcgps-integration-service/references/rcgintsrvc-apis?meta=Delete%2BPromotion%2Bor%2BTactic%2BActual%2BData%2Bin%2BBulk%2Bon%2Ba%2BDaily%2BBasis), [Delete Promotion on Weekly Basis](https://developer.salesforce.com/docs/industries/rcgps-integration-service/references/rcgintsrvc-apis?meta=Delete%2BPromotion%2Bor%2BTactic%2BActual%2BData%2Bon%2Ba%2BWeekly%2BBasis), and [Delete Promotion on Daily Basis](https://developer.salesforce.com/docs/industries/rcgps-integration-service/references/rcgintsrvc-apis?meta=Delete%2BPromotion%2Bor%2BTactic%2BActual%2BData%2Bon%2Ba%2BDaily%2BBasis). | Test the APIs. |
| New GET Actuals API to query the actual KPI values for promotion tactics. See [Get Promotion Actuals on a Daily Basis](https://developer.salesforce.com/docs/industries/rcgps-integration-service/references/rcgintsrvc-apis?meta=Get%2BPromotion%2BActuals%2Bon%2Ba%2BDaily%2BBasis) and [Get Promotion Actuals on a Weekly Basis](https://developer.salesforce.com/docs/industries/rcgps-integration-service/references/rcgintsrvc-apis?meta=Get%2BPromotion%2BActuals%2Bon%2Ba%2BWeekly%2BBasis). | Test the APIs. |
| New Rejection Log API to proactively monitor transactions and payloads loaded to the CGPS during a period. See [Add or Update Measures on a Daily Basis](https://developer.salesforce.com/docs/industries/rcgps-integration-service/references/rcgintsrvc-apis?meta=Add%2Bor%2BUpdate%2BMeasures%2Bon%2Ba%2BDaily%2BBasis), [Add or Update Measures on a Weekly Basis](https://developer.salesforce.com/docs/industries/rcgps-integration-service/references/rcgintsrvc-apis?meta=Add%2Bor%2BUpdate%2BMeasures%2Bon%2Ba%2BWeekly%2BBasis), and [Add or Update Measures at Weekly Level](https://developer.salesforce.com/docs/industries/rcgps-integration-service/references/rcgintsrvc-apis?meta=Add%2Bor%2BUpdate%2BMeasures%2Bat%2BWeekly%2BLevel). | Test the API. |
| Integration APIs can now send NULL updates for incorrect integrated records. For more information, see [Get a List of Transactions for a Time Period](https://developer.salesforce.com/docs/industries/rcgps-integration-service/references/rcgintsrvc-apis?meta=Get%2Ba%2BList%2Bof%2BTransactions%2Bfor%2Ba%2BTime%2BPeriod). | Test integrations with this API. |