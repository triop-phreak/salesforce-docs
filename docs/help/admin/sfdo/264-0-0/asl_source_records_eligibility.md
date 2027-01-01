---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0d28dc7dc6a9115007a4bb7b3158ee80bf8b85ae0eea5fad6a8e76785a531234
title: Source Records Eligibility
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/asl_source_records_eligibility.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.asl_source_records_eligibility.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fbacedc1424ed232d5d52269cb82a4a0dbd9fd414fd0d33263b597c344c8e1cd
description: Accounting Subledger applies eligibility criteria to select source records to process.
products:
  - Education
  - Cross Cloud
release: "264"
---
# Source Records Eligibility

Accounting Subledger applies eligibility criteria to select source records to process.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="REQUIRED EDITIONS"><caption>REQUIRED EDITIONS</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Accounting Subledger</td></tr></tbody></table>

Accounting Subledger only considers source records based on criteria that you define on the accounting set. Then, it generates transaction journal records for source records that meet the mapping and field requirements described in this table. We update the transaction journal records if a paid or written off record is later changed. See [Configure Accounting Set Settings](https://help.salesforce.com/s/articleView?id=sfdo.asl_configure_accounting_set_settings.htm&release=264.0.0&type=5 "After you map source fields to accounting set destination fields, configure how Accounting Subledger generates transaction journal records for each accounting set.") and [Amount Corrections](https://help.salesforce.com/s/articleView?id=sfdo.asl_adjust_payment_expense_records.htm&release=264.0.0&type=5 "If there's a mistake in the payment amount, edit the record and then save your changes. For amount increases, decreases, or adjustments, we create delta amounts to account for the difference. For significant changes, such as a change to payment dates or funds, or if a payment is refunded, we reverse the record, and then create another record with the revised values.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-accounting_subledger-264-0-0-production-enus/5fb449a3-815e-4c33-8afd-0b051df8ddc3/images/icon_note.png)

Note Not all Amount fields apply, as they depend on the object model selected for the accounting set.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8235e94"> If, on the Source Record...</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8235e97">Then, Map these Fields from the Source Record</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="If, on the Source Record..." class="slds-cell-wrap" style="vertical-align:top;" headers="d8235e94 ">Checkbox mapped to Payment Paid is selected</td>

          <td data-label="Then, Map these Fields from the Source Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d8235e97 "><a name="asl_source_records_eligibility__ul_nz2_sf5_z5b"><!-- --></a>
            <ul id="asl_source_records_eligibility__ul_nz2_sf5_z5b">
              <li dir="ltr">Fund Name </li>

              <li dir="ltr">Payment Method (not required but recommended) </li>

              <li dir="ltr">Payment Paid Date</li>

              <li dir="ltr">All mapped Amount fields:<a name="asl_source_records_eligibility__ul_oz2_sf5_z5b"><!-- --></a>
                <ul id="asl_source_records_eligibility__ul_oz2_sf5_z5b">
                  <li dir="ltr">Fund Account Allocation Amount</li>
                  <li dir="ltr">Overall Amount</li>
                  <li dir="ltr">Payment/Expense Account</li>
                </ul>
              </li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="If, on the Source Record..." class="slds-cell-wrap" style="vertical-align:top;" headers="d8235e94 ">Checkbox mapped to Written-Off is selected</td>

          <td data-label="Then, Map these Fields from the Source Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d8235e97 "><a name="asl_source_records_eligibility__ul_nbk_tf5_z5b"><!-- --></a>
            <ul id="asl_source_records_eligibility__ul_nbk_tf5_z5b">
              <li dir="ltr">Fund Name </li>

              <li dir="ltr">Payment Paid Date </li>

              <li dir="ltr">All mapped Amount fields:<a name="asl_source_records_eligibility__ul_obk_tf5_z5b"><!-- --></a>
                <ul id="asl_source_records_eligibility__ul_obk_tf5_z5b">
                  <li dir="ltr">Fund Account Allocation Amount </li>
                  <li dir="ltr">Overall Amount </li>
                  <li dir="ltr">Payment/Expense Amount </li>
                </ul>
              </li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="If, on the Source Record..." class="slds-cell-wrap" style="vertical-align:top;" headers="d8235e94 ">Checkbox mapped to Generate Expected Revenue/Expense is selected</td>

          <td data-label="Then, Map these Fields from the Source Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d8235e97 "><a name="asl_source_records_eligibility__ul_ghs_vf5_z5b"><!-- --></a>
            <ul id="asl_source_records_eligibility__ul_ghs_vf5_z5b">
              <li dir="ltr">Payment Scheduled Date </li>

              <li dir="ltr">All mapped Amount fields:<a name="asl_source_records_eligibility__ul_hhs_vf5_z5b"><!-- --></a>
                <ul id="asl_source_records_eligibility__ul_hhs_vf5_z5b">
                  <li dir="ltr">Fund Account Allocation Amount </li>
                  <li dir="ltr">Overall Amount </li>
                  <li dir="ltr">Payment/Expense Amount </li>
                </ul>
              </li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

To prevent incomplete or inaccurate results, consider creating your own validation rules to enforce these data requirements when you edit source records.