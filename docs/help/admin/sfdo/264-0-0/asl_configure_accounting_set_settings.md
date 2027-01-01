---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e73bb6372de8c498ac63aa5c5f49d616ac9e130acc386d6927f18742f51ec302
title: Configure Accounting Set Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/asl_configure_accounting_set_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.asl_configure_accounting_set_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fe42f358db1c1b30588bd02d8add7e2f8f8140358df8af692404d716c7530304
description: After you map source fields to accounting set destination fields, configure how Accounting Subledger generates transaction journal records for each accounting set.
products:
  - Education
  - Cross Cloud
release: "264"
---
# Configure Accounting Set Settings

After you map source fields to accounting set destination fields, configure how Accounting Subledger generates transaction journal records for each accounting set.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="REQUIRED EDITIONS AND USER PERMISSIONS"><caption>REQUIRED EDITIONS AND USER PERMISSIONS</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Accounting Subledger</td></tr></tbody></table>

 
| User Permissions Needed |   |
| --- | --- |
| To set up Accounting Settings: | Manage Accounting Subledger |

1. From Setup, in the Quick Find box, enter Accounting Sets, and then select **Accounting Sets**.
2. Next to the accounting set to configure, click ![Show Actions icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-accounting_subledger-264-0-0-production-enus/5fb449a3-815e-4c33-8afd-0b051df8ddc3/resources-product/images/show_more_actions_icon.png), and then select **Edit**.
3. Click **Next** , and then click **Next** on the following page.
4. Configure these settings. <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2678e133">Field</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2678e135">Description</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d2678e133 ">Accounting Set Type</td>
              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d2678e135 "> Indicates whether the accounting set generates revenue or expense type transaction journal records.</td>
            </tr>
            <tr class="">
              <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d2678e133 ">Accounting Record Start Date</td>
              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d2678e135 ">Filters source records to process based on the date. Accounting Subledger only considers records created on or after this date.</td>
            </tr>
            <tr class="">
              <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d2678e133 ">Run Order</td>
              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d2678e135 ">Determines the sequence in which accounting sets run. Accounting Subledger applies this number in ascending order and processes accounting sets with an empty run order last. If you have multiple sets with the same run order, we sort by ascending order of their developer name. </td>
            </tr>
            <tr class="">
              <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d2678e133 ">Default Accrued Account Code</td>
              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d2678e135 ">The code for your accounting system's default accrual account. See <a href="https://help.salesforce.com/s/articleView?id=sfdo.asl_gl_codes.htm&amp;release=264.0.0&amp;type=5" title="In an accounting system, each line in a general ledger is assigned an account or a fund account. The GL Code field on the Transaction Journal object identifies each account. We assign GL codes based on accounting set fields.">GL Codes</a>.</td>
            </tr>
            <tr class="">
              <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d2678e133 ">Default Write Off Account Code</td>
              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d2678e135 ">The code for your accounting system's written-off payments. See <a href="https://help.salesforce.com/s/articleView?id=sfdo.asl_gl_codes.htm&amp;release=264.0.0&amp;type=5" title="In an accounting system, each line in a general ledger is assigned an account or a fund account. The GL Code field on the Transaction Journal object identifies each account. We assign GL codes based on accounting set fields.">GL Codes</a>.</td>
            </tr>
            <tr class="">
              <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d2678e133 ">Expected Cash Flow Grouping</td>
              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d2678e135 ">Determines whether Accounting Subledger groups transaction journal records by fund account or by a combination of fund account and due date. Changing this setting doesn't impact existing records; it only affects records created or reversed afterwards. See <a href="https://help.salesforce.com/s/articleView?id=sfdo.asl_cf_grouping.htm&amp;release=264.0.0&amp;type=5" title="Configure how to group transaction journal records. Depending on the type of cash flows, identify them by fund account, or fund account and due date.">Cash Flow Grouping</a>.</td>
            </tr>
            <tr class="">
              <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d2678e133 ">Paid Cash Flow Grouping</td>
              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d2678e135 ">
                <p>Determines the level of detail for generated transaction journal records: </p>
                <ul>
                  <li>Group by Summary: Accounting Subledger only splits credits for revenue and debits for expenses by fund accounts.</li>
                  <li>Group by Fund Account: Accounting Subledger splits all transaction journal records by fund accounts. Then, it creates secondary records for payment type records, but not for transaction type records. </li>
                </ul>
                <p style="margin-bottom:0;">Changing this setting impacts existing records, so we recommend that you don't do so if you already generated accounting data. See <a href="https://help.salesforce.com/s/articleView?id=sfdo.asl_cf_grouping.htm&amp;release=264.0.0&amp;type=5" title="Configure how to group transaction journal records. Depending on the type of cash flows, identify them by fund account, or fund account and due date.">Cash Flow Grouping</a>.</p>
              </td>
            </tr>
          </tbody>
        </table>
5. Select the condition logic to determine which records to process:
    - **All Conditions Are Met (AND)**: Records that meet all the criteria.
    - **Any Condition Is Met (OR)**: Records that meet at least one criteria.
    - **No Conditions Are Met**: All records except records that meet any of the criteria.
6. Set up criteria as needed:
    - **Resource**: Fields from the accounting set's primary object. For formula fields, Salesforce retrieves the last values sent to the Data Processing Engine, rather than the current values when processing the formula. To avoid discrepancies, we recommend that you don't use formula fields based on time boundaries. The dropdown doesn't list all fields. See [Accounting Subledger Limitations](https://help.salesforce.com/s/articleView?id=sfdo.asl_limitations.htm&release=264.0.0&type=5 "Troubleshoot the limits, limitations, and setup considerations for running Accounting Subledger.").
    - **Operator**: How to evaluate the field value.
    - **Value**: The field value to evaluate, depending on the select field. For example, a checkbox's possible values are True or False, and numeric values are numbers.
7. Select the record types to process from the primary object. This field is case-sensitive.
8. Click **Finish**.

- **[Example Criteria Settings](https://help.salesforce.com/s/articleView?id=sfdo.asl_example_criteria_settings.htm&release=264.0.0&type=5)**  
    Review an example of criteria settings to generate transaction journal records only for certain types of fees.