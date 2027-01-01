---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f6601222977ed823cc84f554cacf7a6f2612a18320cf894602ec66b90e869408
title: Considerations for Gift Processing Nonprofit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/fundraising_considerations_for_gift_processing.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.fundraising_considerations_for_gift_processing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8baacc32f48300f1b4b9d3e5c96b82d369bbed0a6bfa7271beee8356f909f14e
description: When you save a gift entry that isn't part of a gift batch, Salesforce processes it. For gift batches, complete a batch dry run and then explicitly process the gift entries in the batch.
products:
  - Nonprofit
release: "264"
---
# Considerations for Gift Processing Nonprofit

When you save a gift entry that isn't part of a gift batch, Salesforce processes it. For gift batches, complete a batch dry run and then explicitly process the gift entries in the batch.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col style="width:100%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17238e36">REQUIRED EDITIONS</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d17238e36 ">Available in: Lightning Experience</td>

        </tr>
        <tr class="">
          <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d17238e36 ">
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and
              <strong>Developer</strong> Editions with Nonprofit Cloud
            </p>
          </td>

        </tr>
      </tbody>
    </table>

It's common to add gifts to a batch over time. You can enter some of the gifts today and finish entering them at the end of the week. And in between, the data in Fundraising can change. Tracking these changes manually is cumbersome. To help prevent errors from occurring when you process your batch, initiate a batch dry run.

Batch dry runs simulate batch processing, validating the data and giving you the opportunity to correct errors. However, they don't commit anything in the database or create any records. You can address the errors and then actually process your batch.

For example, the dry run alerts you that the total count of gift entries in the batch doesn't match the estimated count of gift entries. You can review the gift batch for missing entries, correct the estimated count, or skip this check altogether. Then, process the batch.

During a batch dry run, you can't add or edit gift entries. After the dry run is complete, you can add, edit, or process gift entries.

You can process up to 50,000 gift entries at a time in a gift batch. When you process a gift batch, Salesforce creates or updates these records for each gift entry in the batch:

- Gift transactions.
- Gift transaction designations. When you allocate a gift entry to multiple designations, Salesforce splits the gift into gift transaction designation records using the specified percentages and amounts. Percentage fields support up to eight decimal places to reduce rounding errors for large or complex gifts.
- Gift soft credits. If a gift entry has multiple soft credit recipients, then Salesforce creates multiple gift soft credit records per gift transaction. With Automatic Household Soft Credits on, Salesforce also creates a gift soft credit for each eligible household member without one for that transaction.
- Accounts for new donors.