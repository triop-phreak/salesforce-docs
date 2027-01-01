---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d7c53ce54da8b3f17fc0fa7400393264635a98af9f60d53ab4a656ddc8290fc6
title: Record Creation for the General Ledger Account Assignment Rule
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_gl_account_assignment_rules_create_result.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_gl_account_assignment_rules_create_result.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cd45d98cf0a95881d86632976ffe94ed4858fceb1953c9c0cbfa467bfc2c4713
description: When billing transactions are Posted, Canceled, Voided, or Processed and they match the defined filter criteria and journal entry rules, then dual transaction journals are created for the defined general ledger accounts for each general ledger journal entry rule.
products:
  - Revenue Cloud
release: "264"
---
# Record Creation for the General Ledger Account Assignment Rule

When billing transactions are Posted, Canceled, Voided, or Processed and they match the defined filter criteria and journal entry rules, then dual transaction journals are created for the defined general ledger accounts for each general ledger journal entry rule.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Billing license</a>. Contact your Salesforce account executive for more information.</td></tr></tbody></table>

The debit general ledger account is populated for the debit transaction journal entry, and the credit general ledger account is populated for the credit transaction journal entry. See [Automatic Creation of Dual Transaction Journals](https://help.salesforce.com/s/articleView?id=ind.billing_general_ledger_results.htm&language=en_US).

If multiple general ledger journal entry rules apply to the same transaction type, a corresponding number of transaction journals are generated. For example, if two general ledger journal entry rules are defined for a single transaction type, four transaction journals are created.

The table specifies the records that are created based on the sections filled.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18123e84">Sections</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18123e87">Result</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Sections" class="slds-cell-wrap" style="vertical-align:top;" headers="d18123e84 ">Details section</td>

          <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d18123e87 ">
            <ul>
              <li>One General Ledger Account Assignment Rule record is created immediately.</li>

              <li>Dual transaction journals are created when billing transactions that meet the
                rule are created for an active general ledger account assignment rule.</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Sections" class="slds-cell-wrap" style="vertical-align:top;" headers="d18123e84 ">Details and Filter Criteria sections</td>

          <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d18123e87 ">
            <ul>
              <li>One General Ledger Account Assignment Rule record is created.</li>

              <li>One Billing Batch Filter Criteria record for each filter criterion is
                created.</li>

              <li>Dual transaction journals are created when billing transactions that meet the
                rule are created for an active general ledger account assignment rule.</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Sections" class="slds-cell-wrap" style="vertical-align:top;" headers="d18123e84 ">Details and General Ledger Journal Entry Rules sections</td>

          <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d18123e87 ">
            <ul>
              <li>One General Ledger Account Assignment Rule record is created immediately.</li>

              <li>One General Ledger Journal Entry Rule record is created for each row.</li>

              <li>Dual transaction journals are created when billing transactions that meet the
                rule are created for an active general ledger account assignment rule.</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Sections" class="slds-cell-wrap" style="vertical-align:top;" headers="d18123e84 ">Details, Filter Criteria, and General Ledger Journal Entry Rules sections</td>

          <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d18123e87 ">
            <ul>
              <li>One General Ledger Account Assignment Rule record is created immediately.</li>

              <li>One Billing Batch Filter Criteria record is created for each filter
                criterion.</li>

              <li>One General Ledger Journal Entry Rule record is created for each row.</li>

              <li>Dual transaction journals are created when billing transactions that meet the
                rule are created for an active general ledger account assignment rule.</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note If you clone a general ledger account assignment rule, the filter criteria and general ledger journal entry rule sections aren't cloned.